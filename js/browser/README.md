# Gatling JS - Browser module

Gatling JS is a JavaScript/TypeScript interface for the [Gatling load testing tool](https://gatling.io/).

This package contains the Gatling JS DSL for Gatling Browser: virtual users driving real browsers, with an API shaped
like [Playwright for JavaScript](https://playwright.dev/docs/api/class-page).

```ts
import { simulation, scenario, constantConcurrentUsers, pause } from "@gatling.io/core";
import { browser, browserClose, expect, page } from "@gatling.io/browser";

export default simulation((setUp) => {
  const browserProtocol = browser.maxBrowsers(1).maxContextsPerBrowser(5);

  const shoppers = scenario("Shopper").exec(
    browser("Home").on(page.goto("https://ecomm.gatling.io")),
    browser("Search").on(
      page.getByRole("textbox", { name: "Search products..." }).fill("Satchel"),
      page.getByRole("textbox", { name: "Search products..." }).press("Enter"),
      expect(page.getByRole("heading", { name: "Blue Stuff Satchel" })).toBeVisible()
    ),
    pause(1),
    browserClose()
  );

  setUp(shoppers.injectClosed(constantConcurrentUsers(5).during(60))).protocols(browserProtocol);
});
```

## Recording a simulation

Instead of writing a simulation by hand, click through your application in a real browser and let the browser recorder
generate it:

```bash
npx gatling browser-recorder --url https://ecomm.gatling.io --name Shop
```

A Chromium window opens on the url. Do what a user does, then close the window (or press Enter in the console): the
recorder writes the recording, `recordings/Shop.recording.json`, to commit with the code, generates
`src/ShopChains.ts` (a chain per page) and `src/ShopSimulation.gatling.ts` (or `.js` in a JavaScript project), and
replays the steps headless once to validate them. The generated code is yours: recording again never overwrites a file
you edited. Give the recorder's other options after `--`, for example `-- --list-steps` and `-- --from 3` to re-record
an existing recording from a step, or `-- --repair` to repair its broken locators. If your application uses another
test id attribute than `data-testid`, give it with `-- --test-id-attribute data-cy`: the recording gets `getByTestId`
locators on it, and the generated simulation `browser.testIdAttribute("data-cy")`.

Playwright downloads its Chromium on first use. When your network blocks its download servers, use the Chrome or Edge of
your computer: `-- --channel chrome` (or `msedge`) for the recorder. The generated simulation gets
`browser.channel("chrome")` in its protocol, to run locally in the same browser; add it by hand to a simulation you
wrote. Gatling Enterprise ignores `channel`.

## Coming from Playwright

Locators, actions, option objects and assertions have Playwright for JavaScript's names and shapes, so Playwright code
reads, and mostly pastes, as is: `page.goto(url)`, `page.getByRole("button", { name: "Buy" }).click()`,
`expect(locator).not.toBeVisible()`, `page.on("dialog", (dialog) => dialog.dismiss())`...

What's Gatling's:

- each `browser("name").on(...)` is a step, timed as one request in the reports, listing what it does in order;
- nothing is awaited: the methods describe what the step does instead of running it, so there's no `await`;
- strings accept the Gatling Expression Language (`"#{product}"`), and text arguments also accept a function of the
  Session;
- what Playwright returns (`textContent()`, `evaluate(...)`...) is stored in the Session with `saveAs("key")`;
- `page.goto` and `page.waitForResponse` take gatling-http checks: `page.goto(url).check(status().is(404))`;
- waiting for what an action triggers takes the actions: Playwright's
  `const responsePromise = page.waitForResponse(url); await action; await responsePromise;` is written
  `page.waitForResponse(url, action)`, and `page.waitForEvent("popup", action)` and
  `page.waitForEvent("download", action)` likewise;
- the configuration of Playwright's `use` section (viewport, user agent, locale...) is the protocol's: `browser.locale("fr-FR")`.

Differences in behavior: dialogs are accepted unless a step answers them, a navigation answered with a status of 400 or
more is KO, a step whose page's API calls fail (5xx, 429, network errors) is KO, and a download is waited for until
it's over. Page functions run in the browser: they can't use the simulation's variables, only their argument. In
TypeScript, add `"DOM"` to `compilerOptions.lib` to write them.

The public version of Gatling Browser runs up to 5 virtual users, for 5 minutes, and doesn't report Web Vitals: Gatling
Enterprise runs unlimited ones.

## Questions, help?

Read the [documentation](https://docs.gatling.io).

Join the [Gatling Community Forum](https://community.gatling.io).

Found a real bug? Raise an [issue](https://github.com/gatling/gatling/issues).
