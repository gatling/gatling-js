import { Duration, ProtocolBuilder, asJava, toJvmDuration } from "@gatling.io/core";

import { toJvmEnum } from "./jvm";
import { ColorScheme } from "./options";

import JvmBrowserProtocolBuilder = io.gatling.javaapi.browser.BrowserProtocolBuilder;

/**
 * DSL for building the browser protocol configuration. What Playwright sets in its config file's `use` section
 * (viewport, userAgent, locale...) is set here.
 *
 * Immutable, so all methods return a new occurrence and leave the original unmodified.
 */
export interface BrowserProtocolBuilder extends ProtocolBuilder {
  /**
   * Use Chromium (default).
   *
   * @returns a new BrowserProtocolBuilder instance
   */
  chromium(): BrowserProtocolBuilder;

  /**
   * Use Firefox.
   *
   * @returns a new BrowserProtocolBuilder instance
   */
  firefox(): BrowserProtocolBuilder;

  /**
   * Use WebKit.
   *
   * @returns a new BrowserProtocolBuilder instance
   */
  webkit(): BrowserProtocolBuilder;

  /**
   * Run the browsers headless or not.
   *
   * @param headless - true for headless
   * @returns a new BrowserProtocolBuilder instance
   */
  headless(headless: boolean): BrowserProtocolBuilder;

  /**
   * Define the browser channel.
   *
   * @param channel - e.g. "chromium-headless-shell", "chrome", "msedge"
   * @returns a new BrowserProtocolBuilder instance
   */
  channel(channel: string): BrowserProtocolBuilder;

  /**
   * Use a browser executable instead of the bundled one.
   *
   * @param path - the executable path
   * @returns a new BrowserProtocolBuilder instance
   */
  executablePath(path: string): BrowserProtocolBuilder;

  /**
   * Add browser command line switches, appended to the ones already set.
   *
   * @param args - the switches
   * @returns a new BrowserProtocolBuilder instance
   */
  args(...args: string[]): BrowserProtocolBuilder;

  /**
   * Chromium only: run V8 with --optimize-for-size, so each renderer sizes its JS heap for memory rather than speed.
   * Default false: it cuts a long-lived context's memory 2.5 to 3 times, but costs ~20% CPU and shifts the measured
   * Web Vitals of a heavy app. For memory-bound load generators.
   *
   * @param enabled - true to enable
   * @returns a new BrowserProtocolBuilder instance
   */
  v8OptimizeForSize(enabled: boolean): BrowserProtocolBuilder;

  /**
   * Define the browser launch timeout.
   *
   * @param timeout - the timeout, a number of seconds or a duration
   * @returns a new BrowserProtocolBuilder instance
   */
  launchTimeout(timeout: Duration): BrowserProtocolBuilder;

  /**
   * Chromium only: hosts (patterns like *.doubleclick.net are supported) that fail DNS resolution, cheaper than
   * request interception. Appended to the ones already set.
   *
   * @param hosts - the hosts
   * @returns a new BrowserProtocolBuilder instance
   */
  blockHosts(...hosts: string[]): BrowserProtocolBuilder;

  /**
   * Chromium only: block a built-in list of about 110 analytics, tag manager, advertising, session replay, real user
   * monitoring and chat widget services, so the test neither hits third parties you don't own nor measures their
   * slowness.
   *
   * @returns a new BrowserProtocolBuilder instance
   */
  blockKnownThirdParties(): BrowserProtocolBuilder;

  /**
   * Define the max number of browser contexts (= concurrent virtual users) sharing a browser process.
   *
   * @param max - the max
   * @returns a new BrowserProtocolBuilder instance
   */
  maxContextsPerBrowser(max: number): BrowserProtocolBuilder;

  /**
   * Define the max number of browser processes. Concurrent browser users are capped at maxBrowsers *
   * maxContextsPerBrowser: extra users fail (KO), they don't queue.
   *
   * @param max - the max
   * @returns a new BrowserProtocolBuilder instance
   */
  maxBrowsers(max: number): BrowserProtocolBuilder;

  /**
   * Linux only: cpu list as accepted by taskset -c (e.g. "2-7") for the driver and the browsers. Ignored with a
   * warning elsewhere.
   *
   * @param cpuList - the cpu list
   * @returns a new BrowserProtocolBuilder instance
   */
  cpus(cpuList: string): BrowserProtocolBuilder;

  /**
   * Linux only, when cpus isn't set: split the CPUs in two exclusive sets, so that neither the browsers nor the JVM
   * can starve the other. Default true.
   *
   * @param enabled - whether to split
   * @returns a new BrowserProtocolBuilder instance
   */
  autoCpuSplit(enabled: boolean): BrowserProtocolBuilder;

  /**
   * How many concurrent browser users a CPU handles, to size the browsers' share of autoCpuSplit. Default 3.
   *
   * @param users - the number of concurrent browser users per CPU
   * @returns a new BrowserProtocolBuilder instance
   */
  browserUsersPerCpu(users: number): BrowserProtocolBuilder;

  /**
   * Linux only: oom_score_adj of the browsers (default 1000 so the kernel kills browsers before the JVM).
   *
   * @param score - the score
   * @returns a new BrowserProtocolBuilder instance
   */
  oomScoreAdj(score: number): BrowserProtocolBuilder;

  /**
   * Install the browsers if missing.
   *
   * @param install - true to install
   * @returns a new BrowserProtocolBuilder instance
   */
  installBrowsers(install: boolean): BrowserProtocolBuilder;

  /**
   * Override the browsers location (PLAYWRIGHT_BROWSERS_PATH).
   *
   * @param path - the path
   * @returns a new BrowserProtocolBuilder instance
   */
  browsersPath(path: string): BrowserProtocolBuilder;

  /**
   * Define the viewport size.
   *
   * @param width - the width
   * @param height - the height
   * @returns a new BrowserProtocolBuilder instance
   */
  viewportSize(width: number, height: number): BrowserProtocolBuilder;

  /**
   * Disable the fixed viewport.
   *
   * @returns a new BrowserProtocolBuilder instance
   */
  noViewport(): BrowserProtocolBuilder;

  /**
   * Define the user agent.
   *
   * @param userAgent - the user agent
   * @returns a new BrowserProtocolBuilder instance
   */
  userAgent(userAgent: string): BrowserProtocolBuilder;

  /**
   * Define the locale.
   *
   * @param locale - the locale, e.g. "fr-FR"
   * @returns a new BrowserProtocolBuilder instance
   */
  locale(locale: string): BrowserProtocolBuilder;

  /**
   * Emulate a device of Playwright's list, e.g. "iPhone 15", "Pixel 7" or "Desktop Chrome": its viewport, screen
   * size, user agent, device scale factor, mobile and touch support. viewportSize and userAgent override the
   * device's. It doesn't change the browser.
   *
   * @param name - the device name
   * @returns a new BrowserProtocolBuilder instance
   */
  device(name: string): BrowserProtocolBuilder;

  /**
   * Define the timezone, e.g. "Europe/Paris". Default: the load generator's.
   *
   * @param timezoneId - the timezone ID
   * @returns a new BrowserProtocolBuilder instance
   */
  timezoneId(timezoneId: string): BrowserProtocolBuilder;

  /**
   * Define the position reported to pages, which also needs the "geolocation" permission.
   *
   * @param latitude - the latitude
   * @param longitude - the longitude
   * @param accuracy - the accuracy in meters
   * @returns a new BrowserProtocolBuilder instance
   */
  geolocation(latitude: number, longitude: number, accuracy?: number): BrowserProtocolBuilder;

  /**
   * Grant permissions to every origin, e.g. "geolocation", "notifications", "clipboard-read". Appended to the ones
   * already set.
   *
   * @param permissions - the permissions
   * @returns a new BrowserProtocolBuilder instance
   */
  permissions(...permissions: string[]): BrowserProtocolBuilder;

  /**
   * Define the credentials sent when a server asks for HTTP authentication (basic, digest, NTLM).
   *
   * @param username - the username
   * @param password - the password
   * @returns a new BrowserProtocolBuilder instance
   */
  httpCredentials(username: string, password: string): BrowserProtocolBuilder;

  /**
   * Define the prefers-color-scheme media feature. Default: light.
   *
   * @param colorScheme - the color scheme
   * @returns a new BrowserProtocolBuilder instance
   */
  colorScheme(colorScheme: ColorScheme): BrowserProtocolBuilder;

  /**
   * Ignore HTTPS errors.
   *
   * @returns a new BrowserProtocolBuilder instance
   */
  ignoreHTTPSErrors(): BrowserProtocolBuilder;

  /**
   * Add HTTP headers sent with every request, added to the ones already set.
   *
   * @param headers - the headers, by name
   * @returns a new BrowserProtocolBuilder instance
   */
  extraHTTPHeaders(headers: Record<string, string>): BrowserProtocolBuilder;

  /**
   * Enable or disable JavaScript.
   *
   * @param enabled - true to enable
   * @returns a new BrowserProtocolBuilder instance
   */
  javaScriptEnabled(enabled: boolean): BrowserProtocolBuilder;

  /**
   * Accept the JavaScript dialogs (alert, confirm, prompt) that steps don't answer with page.on("dialog") or
   * page.once("dialog"): confirm returns true, prompt its default value. The default, unlike Playwright, which
   * dismisses them. beforeunload dialogs are always accepted, so navigations go on.
   *
   * @returns a new BrowserProtocolBuilder instance
   */
  acceptDialogs(): BrowserProtocolBuilder;

  /**
   * Dismiss the JavaScript dialogs that steps don't answer: confirm returns false, prompt null, like Playwright.
   *
   * @returns a new BrowserProtocolBuilder instance
   */
  dismissDialogs(): BrowserProtocolBuilder;

  /**
   * Define the default timeout of every browser action, unless overridden with the action's timeout option. Default
   * 30 seconds, like Playwright.
   *
   * @param timeout - the timeout, a number of seconds or a duration
   * @returns a new BrowserProtocolBuilder instance
   */
  defaultTimeout(timeout: Duration): BrowserProtocolBuilder;

  /**
   * Define how long expect assertions retry, unless overridden with the assertion's timeout option. Default 5
   * seconds, like Playwright's expect timeout.
   *
   * @param timeout - the timeout, a number of seconds or a duration
   * @returns a new BrowserProtocolBuilder instance
   */
  expectTimeout(timeout: Duration): BrowserProtocolBuilder;

  /**
   * Collect Web Vitals (TTFB, FCP, LCP, CLS, INP) of each loaded page. Default true. Only effective on Gatling
   * Enterprise: the public version never reports Web Vitals.
   *
   * @param enabled - true to enable
   * @returns a new BrowserProtocolBuilder instance
   */
  webVitals(enabled: boolean): BrowserProtocolBuilder;

  /**
   * Collect what happens in the page during each step: requests and API calls, main-thread blocking, the slowest
   * interaction, JavaScript errors and heap size. Default true. Only effective on Gatling Enterprise.
   *
   * @param enabled - true to enable
   * @returns a new BrowserProtocolBuilder instance
   */
  stepMetrics(enabled: boolean): BrowserProtocolBuilder;

  /**
   * Fail a step when an API call the page makes in the background during it fails: a fetch or XMLHttpRequest call
   * answered with a 5xx or a 429, or without a response (network error, CORS). Only calls to the page's own site, and
   * to applicationHosts, count. Other 4xx statuses don't count, nor aborted calls, calls to blocked hosts, and calls a
   * waitForResponse of the step waits for. Default true. Playwright has no equivalent.
   *
   * @param enabled - false to disable
   * @returns a new BrowserProtocolBuilder instance
   */
  failOnApiCallErrors(enabled: boolean): BrowserProtocolBuilder;

  /**
   * API calls whose failures never fail a step (see failOnApiCallErrors), as URL globs, like page.waitForResponse's.
   *
   * @param urlGlob - a URL glob
   * @param urlGlobs - other URL globs
   * @returns a new BrowserProtocolBuilder instance
   */
  ignoreApiCallErrors(urlGlob: string, ...urlGlobs: string[]): BrowserProtocolBuilder;

  /**
   * Only these statuses of the API calls matching a URL glob never fail a step (see failOnApiCallErrors), e.g.
   * `ignoreApiCallErrors(glob, 503)` for an endpoint whose 503 is handled by the app.
   *
   * @param urlGlob - a URL glob
   * @param status - a status to ignore, 5xx or 429
   * @param statuses - other statuses to ignore
   * @returns a new BrowserProtocolBuilder instance
   */
  ignoreApiCallErrors(urlGlob: string, status: number, ...statuses: number[]): BrowserProtocolBuilder;

  /**
   * The application's hosts on other sites than the page's, whose API calls' failures fail a step too (see
   * failOnApiCallErrors), e.g. "*.supabase.co". Appended to the ones already set.
   *
   * @param host - a host pattern
   * @param hosts - other host patterns
   * @returns a new BrowserProtocolBuilder instance
   */
  applicationHosts(host: string, ...hosts: string[]): BrowserProtocolBuilder;

  /**
   * Capture the page when a step fails: a screenshot and an error-context.md (the error and the page's ARIA
   * snapshot), listed in an index.html. Taken after the step's response time is measured. Default true.
   *
   * @param enabled - true to enable
   * @returns a new BrowserProtocolBuilder instance
   */
  screenshotsOnKo(enabled: boolean): BrowserProtocolBuilder;

  /**
   * Where to write the captures of failed steps: a screenshots/<date-time> subdirectory is created. Default
   * target/gatling-browser. Ignored on Gatling Enterprise, which writes no file.
   *
   * @param path - the directory
   * @returns a new BrowserProtocolBuilder instance
   */
  screenshotsDirectory(path: string): BrowserProtocolBuilder;

  /**
   * Define the attribute used by getByTestId, default "data-testid".
   *
   * @param attributeName - the attribute name
   * @returns a new BrowserProtocolBuilder instance
   */
  testIdAttribute(attributeName: string): BrowserProtocolBuilder;
}

export const wrapBrowserProtocolBuilder = (_underlying: JvmBrowserProtocolBuilder): BrowserProtocolBuilder => {
  const wrap = wrapBrowserProtocolBuilder;
  return {
    _underlying,
    chromium: () => wrap(_underlying.chromium()),
    firefox: () => wrap(_underlying.firefox()),
    webkit: () => wrap(_underlying.webkit()),
    headless: (headless: boolean) => wrap(_underlying.headless(headless)),
    channel: (channel: string) => wrap(_underlying.channel(channel)),
    executablePath: (path: string) => wrap(_underlying.executablePath(path)),
    args: (...args: string[]) => wrap(_underlying.args(...args)),
    v8OptimizeForSize: (enabled: boolean) => wrap(_underlying.v8OptimizeForSize(enabled)),
    launchTimeout: (timeout: Duration) => wrap(_underlying.launchTimeout(toJvmDuration(timeout))),
    blockHosts: (...hosts: string[]) => wrap(_underlying.blockHosts(...hosts)),
    blockKnownThirdParties: () => wrap(_underlying.blockKnownThirdParties()),
    maxContextsPerBrowser: (max: number) => wrap(_underlying.maxContextsPerBrowser(max)),
    maxBrowsers: (max: number) => wrap(_underlying.maxBrowsers(max)),
    cpus: (cpuList: string) => wrap(_underlying.cpus(cpuList)),
    autoCpuSplit: (enabled: boolean) => wrap(_underlying.autoCpuSplit(enabled)),
    browserUsersPerCpu: (users: number) => wrap(_underlying.browserUsersPerCpu(users)),
    oomScoreAdj: (score: number) => wrap(_underlying.oomScoreAdj(score)),
    installBrowsers: (install: boolean) => wrap(_underlying.installBrowsers(install)),
    browsersPath: (path: string) => wrap(_underlying.browsersPath(path)),
    viewportSize: (width: number, height: number) => wrap(_underlying.viewportSize(width, height)),
    noViewport: () => wrap(_underlying.noViewport()),
    userAgent: (userAgent: string) => wrap(_underlying.userAgent(userAgent)),
    locale: (locale: string) => wrap(_underlying.locale(locale)),
    device: (name: string) => wrap(_underlying.device(name)),
    timezoneId: (timezoneId: string) => wrap(_underlying.timezoneId(timezoneId)),
    geolocation: (latitude: number, longitude: number, accuracy?: number) =>
      wrap(
        accuracy === undefined
          ? _underlying.geolocation(latitude, longitude)
          : _underlying.geolocation(latitude, longitude, accuracy)
      ),
    permissions: (...permissions: string[]) => wrap(_underlying.permissions(...permissions)),
    httpCredentials: (username: string, password: string) => wrap(_underlying.httpCredentials(username, password)),
    colorScheme: (colorScheme: ColorScheme) => wrap(_underlying.colorScheme(toJvmEnum("ColorScheme", colorScheme))),
    ignoreHTTPSErrors: () => wrap(_underlying.ignoreHTTPSErrors()),
    extraHTTPHeaders: (headers: Record<string, string>) =>
      wrap(_underlying.extraHTTPHeaders(asJava(headers) as java.util.Map<string, string>)),
    javaScriptEnabled: (enabled: boolean) => wrap(_underlying.javaScriptEnabled(enabled)),
    acceptDialogs: () => wrap(_underlying.acceptDialogs()),
    dismissDialogs: () => wrap(_underlying.dismissDialogs()),
    defaultTimeout: (timeout: Duration) => wrap(_underlying.defaultTimeout(toJvmDuration(timeout))),
    expectTimeout: (timeout: Duration) => wrap(_underlying.expectTimeout(toJvmDuration(timeout))),
    webVitals: (enabled: boolean) => wrap(_underlying.webVitals(enabled)),
    stepMetrics: (enabled: boolean) => wrap(_underlying.stepMetrics(enabled)),
    failOnApiCallErrors: (enabled: boolean) => wrap(_underlying.failOnApiCallErrors(enabled)),
    // (String, String...) or (String, int, int...): GraalJS picks the overload from the arguments' types
    ignoreApiCallErrors: (urlGlob: string, ...rest: string[] | number[]) =>
      wrap((_underlying as any).ignoreApiCallErrors(urlGlob, ...rest)),
    applicationHosts: (host: string, ...hosts: string[]) => wrap(_underlying.applicationHosts(host, ...hosts)),
    screenshotsOnKo: (enabled: boolean) => wrap(_underlying.screenshotsOnKo(enabled)),
    screenshotsDirectory: (path: string) => wrap(_underlying.screenshotsDirectory(path)),
    testIdAttribute: (attributeName: string) => wrap(_underlying.testIdAttribute(attributeName))
  };
};
