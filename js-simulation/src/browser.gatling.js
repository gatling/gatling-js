import { simulation, scenario, constantConcurrentUsers, pause, getParameter } from "@gatling.io/core";
import { browser, browserClose, expect, page } from "@gatling.io/browser";

export default simulation((setUp) => {
  // Load VU count from system properties
  // Reference: https://docs.gatling.io/guides/passing-parameters/
  const vu = parseInt(getParameter("vu", "1"));

  // Define the browser configuration: the public version of Gatling Browser runs up to 5 virtual users, for 5 minutes
  const browserProtocol = browser.maxBrowsers(1).maxContextsPerBrowser(5).blockKnownThirdParties();

  // Each browser("name") is a step, timed as one request in the reports: what it does reads like Playwright code
  const scn = scenario("Shopper").exec(
    browser("Home").on(
      page.goto("https://ecomm.gatling.io"),
      expect(page.getByRole("button", { name: "Add to Cart" }).first()).toBeVisible()
    ),
    pause(1),
    browser("Search").on(
      page.getByRole("textbox", { name: "Search products..." }).fill("Satchel"),
      page.getByRole("textbox", { name: "Search products..." }).press("Enter"),
      expect(page.getByRole("heading", { name: "Blue Stuff Satchel" })).toBeVisible()
    ),
    pause(1),
    browser("Add to cart").on(page.getByRole("button", { name: "Add to Cart" }).first().click()),
    browserClose()
  );

  setUp(scn.injectClosed(constantConcurrentUsers(vu).during(10))).protocols(browserProtocol);
});
