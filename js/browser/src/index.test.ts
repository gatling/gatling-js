import { Session, Simulation, constantConcurrentUsers, jsonPath, pause, scenario } from "@gatling.io/core";
import { header, status } from "@gatling.io/http";

import {
  browser,
  browserClose,
  browserClosePage,
  browserExportCookiesToHttp,
  browserSwitchToPage,
  expect,
  page
} from "./index";

const runSimulationMock = (_: Simulation): void => {};

const browserProtocol = browser
  .chromium()
  .headless(true)
  .channel("chromium-headless-shell")
  .args("--disable-gpu", "--mute-audio")
  .v8OptimizeForSize(false)
  .launchTimeout(30)
  .launchTimeout({ amount: 30, unit: "seconds" })
  .blockHosts("*.google-analytics.com", "*.doubleclick.net")
  .blockKnownThirdParties()
  .maxBrowsers(2)
  .maxContextsPerBrowser(8)
  .cpus("2-7")
  .autoCpuSplit(true)
  .browserUsersPerCpu(3)
  .oomScoreAdj(1000)
  .installBrowsers(true)
  .browsersPath("/opt/browsers")
  .viewportSize(1280, 720)
  .noViewport()
  .userAgent("Gatling")
  .locale("fr-FR")
  .device("iPhone 15")
  .timezoneId("Europe/Paris")
  .geolocation(48.85, 2.35)
  .geolocation(48.85, 2.35, 10)
  .permissions("geolocation", "notifications")
  .httpCredentials("user", "password")
  .colorScheme("dark")
  .colorScheme("no-preference")
  .ignoreHTTPSErrors()
  .extraHTTPHeaders({ "X-Test": "true" })
  .javaScriptEnabled(true)
  .acceptDialogs()
  .dismissDialogs()
  .defaultTimeout(30)
  .expectTimeout({ amount: 5000, unit: "milliseconds" })
  .webVitals(true)
  .stepMetrics(true)
  .failOnApiCallErrors(true)
  .ignoreApiCallErrors("**/api/analytics", "**/api/tracking")
  .ignoreApiCallErrors("**/api/recommendations", 503, 504)
  .applicationHosts("*.supabase.co")
  .screenshotsOnKo(true)
  .screenshotsDirectory("target/screenshots")
  .testIdAttribute("data-test");

const firefox = browser.firefox();
const webkit = browser.webkit().executablePath("/usr/bin/webkit");

// Playwright code reads, and mostly pastes, as is: what's Gatling's is browser("name").on(...) around it
const shop = scenario("Shop").exec(
  browser("Home").on(page.goto("https://shop.example.com")),
  browser("Home with options").on(
    page
      .goto("https://shop.example.com", { waitUntil: "domcontentloaded", timeout: 10_000, referer: "https://a.b" })
      .check(status().is(200), header("Content-Type").is("text/html"))
  ),
  browser((session: Session) => `Product ${session.get("product")}`).on(
    page.goto((session: Session) => `https://shop.example.com/${session.get("product")}`)
  ),
  browser("Reload").on(page.reload()),
  browser("Reload with options").on(page.reload({ waitUntil: "networkidle" })),
  browser("Back").on(page.goBack()),
  browser("Back with options").on(page.goBack({ timeout: 5000 }), expect(page).toHaveTitle("Home")),
  browser("Forward").on(page.goForward({ waitUntil: "commit" })),
  browser("Search").on(
    page.getByPlaceholder("Search").fill("#{product}"),
    page.getByPlaceholder("Search").press("Enter"),
    page.waitForURL("**/search?**"),
    page.waitForURL(/\/search\?q=.+/i, { waitUntil: "load", timeout: 10_000 }),
    page.waitForURL((url) => url.pathname === "/search" && url.searchParams.get("q") !== null),
    page.waitForLoadState(),
    page.waitForLoadState("networkidle"),
    page.waitForLoadState("domcontentloaded", { timeout: 5000 })
  ),
  browser("Locators").on(
    page.getByRole("button").click(),
    page.getByRole("button", { name: "Buy" }).click(),
    page
      .getByRole("heading", {
        name: /Welcome/,
        level: 1,
        exact: true,
        checked: false,
        disabled: false,
        expanded: true,
        includeHidden: false,
        pressed: false,
        selected: true,
        description: "#{description}"
      })
      .click(),
    page.getByRole("link", { name: (session: Session) => session.get("product") }).click(),
    page.getByText("Welcome").click(),
    page.getByText("Welcome", { exact: true }).click(),
    page.getByText(/welcome/i).click(),
    page.getByText((session: Session) => session.get("greeting")).click(),
    page.getByLabel("Password").fill("secret"),
    page.getByLabel(/password/i, { exact: false }).fill("secret"),
    page.getByPlaceholder("name@example.com").fill("#{email}"),
    page.getByAltText("logo").click(),
    page.getByTitle("Issues count").click(),
    page.getByTestId("directions").click(),
    page.getByTestId(/direction/).click(),
    page.locator("css=button").click(),
    page.locator("//button").click(),
    page.locator("li", { hasText: "Product 2", hasNotText: /sold out/i }).click(),
    page.locator("li", { has: page.getByRole("button"), hasNot: page.getByText("Out of stock") }).click(),
    page.locator((session: Session) => `#${session.get("id")}`).click(),
    page.frameLocator("#payment").getByLabel("Card number").fill("4242 4242 4242 4242"),
    page.frameLocator("#payment").locator("input").first().fill("12/30"),
    page.frameLocator("#payment").owner().click()
  ),
  browser("Composed locators").on(
    page.getByRole("listitem").first().click(),
    page.getByRole("listitem").last().click(),
    page.getByRole("listitem").nth(2).click(),
    page.getByRole("listitem").filter({ hasText: "Product 2" }).getByRole("button", { name: "Add" }).click(),
    page
      .getByRole("listitem")
      .filter({ visible: true, has: page.getByText("In stock") })
      .click(),
    page.getByRole("button", { name: "New" }).or(page.getByText("Confirm")).click(),
    page.getByRole("button").and(page.getByTitle("Subscribe")).click(),
    page.locator("article").locator("p").click(),
    page.locator("article").locator(page.getByText("Read more"), { hasText: "more" }).click(),
    page.locator("iframe").contentFrame().getByRole("button").click(),
    page.locator("form").getByLabel("Name").fill("John"),
    page.locator("form").getByPlaceholder("Name").fill("John"),
    page.locator("form").getByAltText("Name").click(),
    page.locator("form").getByTitle("Name").click(),
    page.locator("form").getByTestId("name").click(),
    page.locator("form").getByText("Name").click()
  ),
  browser("Actions").on(
    page.getByRole("button").click({
      button: "right",
      clickCount: 2,
      delay: 100,
      force: true,
      modifiers: ["Shift", "ControlOrMeta"],
      noWaitAfter: true,
      position: { x: 10, y: 20 },
      steps: 5,
      timeout: 1000,
      trial: true
    }),
    page.getByRole("button").dblclick({ button: "left", position: { x: 1, y: 2 } }),
    page.getByRole("button").hover({ modifiers: ["Alt"], position: { x: 1, y: 1 }, trial: true }),
    page.getByLabel("Name").fill((session: Session) => session.get("name"), { force: true, timeout: 1000 }),
    page.getByLabel("Name").clear(),
    page.getByLabel("Name").clear({ force: true }),
    page.getByLabel("Name").press("Control+A", { delay: 10 }),
    page.getByLabel("Name").pressSequentially("Hello", { delay: 100 }),
    page.getByLabel("Name").pressSequentially((session: Session) => session.get("name")),
    page.getByRole("checkbox").check(),
    page.getByRole("checkbox").check({ position: { x: 1, y: 1 }, trial: true }),
    page.getByRole("checkbox").uncheck({ force: true }),
    page.getByRole("checkbox").setChecked(true),
    page.getByRole("checkbox").setChecked(false, { timeout: 1000 }),
    page.getByLabel("Color").selectOption("blue"),
    page.getByLabel("Color").selectOption(["red", "green"], { force: true }),
    page.getByLabel("Color").selectOption({ label: "Blue" }),
    page.getByLabel("Color").selectOption([{ value: "red" }, { index: 2 }]),
    page.getByLabel("Color").selectOption((session: Session) => session.get("color")),
    page.getByLabel("Upload").setInputFiles("files/report.pdf"),
    page.getByLabel("Upload").setInputFiles(["files/a.pdf", "files/b.pdf"], { timeout: 5000 }),
    page.getByLabel("Upload").setInputFiles({ name: "file.txt", mimeType: "text/plain", buffer: [104, 105] }),
    page.getByLabel("Upload").setInputFiles([
      { name: "a.txt", mimeType: "text/plain", buffer: [97] },
      { name: "b.txt", mimeType: "text/plain", buffer: [98] }
    ]),
    page.locator("#item").dragTo(page.locator("#cart")),
    page.locator("#item").dragTo(page.locator("#cart"), {
      sourcePosition: { x: 1, y: 1 },
      targetPosition: { x: 2, y: 2 },
      steps: 10
    }),
    page.getByLabel("Name").focus(),
    page.getByLabel("Name").focus({ timeout: 1000 }),
    page.locator("#button").dispatchEvent("click"),
    page.locator("#zone").dispatchEvent("dragstart", { bubbles: true }, { timeout: 1000 }),
    page.locator("footer").scrollIntoViewIfNeeded(),
    page.locator("footer").scrollIntoViewIfNeeded({ timeout: 1000 }),
    page.locator(".spinner").waitFor(),
    page.locator(".spinner").waitFor({ state: "detached", timeout: 10_000 })
  ),
  browser("Extractions").on(
    page.getByRole("listitem").count().saveAs("count"),
    page.locator(".price").textContent().saveAs("price"),
    page.locator(".price").textContent({ timeout: 1000 }).saveAs("price"),
    page.locator(".price").innerText().saveAs("price"),
    page.getByLabel("Name").inputValue().saveAs("name"),
    page.getByRole("link").getAttribute("href").saveAs("href"),
    page.getByRole("link").getAttribute("href", { timeout: 1000 }).saveAs("href"),
    page.evaluate(() => document.title).saveAs("title"),
    page.evaluate((selector: string) => document.querySelectorAll(selector).length, "li").saveAs("count"),
    page.evaluate((arg: { a: number; b: number[] }) => arg.a + arg.b.length, { a: 1, b: [1, 2] }).saveAs("sum"),
    page.evaluate("document.title").saveAs("title"),
    page.evaluate(
      (id: string) => document.getElementById(id),
      (session: Session) => session.get("id")
    ),
    page.waitForFunction(() => (window as any).ready === true),
    page.waitForFunction((n: number) => document.querySelectorAll("li").length >= n, 10, { polling: 100 }),
    page.waitForFunction("window.ready", undefined, { timeout: 5000 })
  ),
  browser("Events").on(
    page.waitForResponse("**/api/cart", page.getByRole("button", { name: "Add" }).click()),
    page
      .waitForResponse(
        /\/api\/cart/,
        { timeout: 5000 },
        page.getByRole("button").click(),
        page.getByRole("link").click()
      )
      .check(status().is(201), jsonPath("$.id").saveAs("cartId")),
    page.waitForResponse(
      (response) => response.url().endsWith("/api/cart") && response.request().method() === "POST",
      page.getByRole("button").click()
    ),
    page.waitForResponse(
      (response) => response.status() === 200 && response.headerValue("content-type") !== null && response.ok(),
      { timeout: 1000 },
      page.getByRole("button").click()
    ),
    page.waitForEvent("popup", page.getByText("Open popup").click()),
    page.waitForEvent("popup", { timeout: 5000 }, page.getByText("Open popup").click()),
    page.waitForEvent("download", page.getByText("Download").click()),
    page.waitForEvent("download", { timeout: 60_000 }, page.getByText("Download").click()),
    page.on("dialog", (dialog) => dialog.accept()),
    page.once("dialog", (dialog) => {
      if (dialog.type() === "prompt" && dialog.message().length > 0 && dialog.defaultValue() === "") {
        dialog.accept("#{answer}");
      } else if (dialog.type() === "confirm") {
        dialog.accept((session: Session) => session.get("answer"));
      } else {
        dialog.dismiss();
      }
    })
  ),
  browser("Assertions").on(
    expect(page.getByText("Welcome")).toBeVisible(),
    expect(page.getByText("Welcome")).toBeVisible({ visible: false, timeout: 1000 }),
    expect(page.getByText("Loading")).not.toBeVisible(),
    expect(page.getByText("Loading")).toBeHidden({ timeout: 1000 }),
    expect(page.getByRole("button")).toBeEnabled({ enabled: true }),
    expect(page.getByRole("button")).toBeDisabled(),
    expect(page.getByRole("checkbox")).toBeChecked(),
    expect(page.getByRole("checkbox")).toBeChecked({ checked: false, indeterminate: false, timeout: 1000 }),
    expect(page.getByRole("checkbox")).not.not.toBeChecked(),
    expect(page.locator("h1")).toHaveText("Welcome"),
    expect(page.locator("h1")).toHaveText(/welcome/i, { ignoreCase: true, useInnerText: true, timeout: 1000 }),
    expect(page.locator("h1")).toHaveText((session: Session) => session.get("title")),
    expect(page.locator("li")).toHaveText(["Apple", "Banana"]),
    expect(page.locator("li")).toHaveText([/apple/i, /banana/i]),
    expect(page.locator("h1")).toContainText("Wel"),
    expect(page.locator("li")).toContainText(["App", "Ban"], { useInnerText: true }),
    expect(page.getByLabel("Name")).toHaveValue("John"),
    expect(page.getByLabel("Name")).toHaveValue(/jo/i, { timeout: 1000 }),
    expect(page.getByRole("listitem")).toHaveCount(3),
    expect(page.getByRole("listitem")).toHaveCount(3, { timeout: 1000 }),
    expect(page.locator("#el")).toBeAttached({ attached: true }),
    expect(page.getByLabel("Name")).toBeEditable({ editable: true }),
    expect(page.locator("#el")).toBeEmpty(),
    expect(page.getByLabel("Name")).toBeFocused(),
    expect(page.locator("#el")).toBeInViewport({ ratio: 0.5 }),
    expect(page.getByLabel("Colors")).toHaveValues(["red", "green"]),
    expect(page.getByLabel("Colors")).toHaveValues([/red/, /green/], { timeout: 1000 }),
    expect(page.getByRole("link")).toHaveAttribute("href", "/home"),
    expect(page.getByRole("link")).toHaveAttribute("href", /home/, { ignoreCase: true }),
    expect(page.locator("#el")).toHaveClass("active selected"),
    expect(page.locator("#el")).toHaveClass(/active/),
    expect(page.locator("li")).toHaveClass(["a", "b"]),
    expect(page.locator("#el")).toContainClass("active"),
    expect(page.locator("li")).toContainClass(["a", "b"], { timeout: 1000 }),
    expect(page.locator("#el")).toHaveId("el"),
    expect(page.locator("#el")).toHaveCSS("display", "flex"),
    expect(page.locator("#el")).toHaveCSS("color", /rgb/),
    expect(page.getByRole("button")).toHaveAccessibleName("Submit"),
    expect(page.getByRole("button")).toHaveAccessibleDescription(/submits/i, { ignoreCase: true }),
    expect(page.getByLabel("Email")).toHaveAccessibleErrorMessage("Invalid email"),
    expect(page.locator("#el")).toHaveRole("button"),
    expect(page).toHaveTitle("Shop"),
    expect(page).toHaveTitle(/shop/i, { timeout: 1000 }),
    expect(page).toHaveTitle((session: Session) => session.get("title")),
    expect(page).toHaveURL("https://shop.example.com/cart"),
    expect(page).toHaveURL(/\/cart$/, { ignoreCase: true, timeout: 1000 }),
    expect(page).not.toHaveURL("**/login")
  ),
  pause(5),
  browserExportCookiesToHttp(),
  browserSwitchToPage(0),
  browserClosePage(),
  browserClose()
);

runSimulationMock((setUp) => {
  setUp(shop.injectClosed(constantConcurrentUsers(10).during(600))).protocols(browserProtocol, firefox, webkit);
});
