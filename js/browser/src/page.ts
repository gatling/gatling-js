import { SessionTo, Wrapper, underlyingSessionTo, underlyingSessionToJava } from "@gatling.io/core";

import { Dialog, Response, Url, toUrl, wrapDialog, wrapResponse } from "./events";
import { isWrapper, toJvmArg, toJvmEnum, toJvmOptions, toJvmPattern } from "./jvm";
import { FrameLocator, Locator, Locators, locators, wrapFrameLocator, wrapLocator } from "./locator";
import {
  FilterOptions,
  LoadState,
  NavigateOptions,
  TimeoutOptions,
  WaitForFunctionOptions,
  WaitUntilOptions
} from "./options";
import {
  BrowserAction,
  BrowserStep,
  ExtractStep,
  NavigateStep,
  ResponseWaitStep,
  wrapBrowserAction,
  wrapBrowserStep,
  wrapExtractStep,
  wrapNavigateStep,
  wrapResponseWaitStep
} from "./steps";

import JvmPage = io.gatling.javaapi.browser.Page;
import JvmDialog = io.gatling.javaapi.browser.Dialog;
import JvmResponse = io.gatling.javaapi.browser.Response;

/**
 * A function run in the page, like Playwright's page functions: its source is sent to the browser, so it can't use
 * the simulation's variables, only its argument.
 */
export type PageFunction = string | ((arg: any) => unknown);

/**
 * The virtual user's current page, like Playwright's Page: `page.goto(url)`, `page.getByRole("button").click()`...
 * When a popup opens (waitForEvent("popup")), it becomes the current page.
 */
export interface Page extends Locators, Wrapper<JvmPage> {
  /**
   * Navigates to the URL and waits for its load. A status of 400 or more makes the step KO, unless a status check
   * says otherwise (check on the returned step).
   *
   * @param url - the URL, expressed as a Gatling Expression Language string or a function of the Session
   * @param options - the options
   * @returns a new NavigateStep
   */
  goto(url: string | SessionTo<string>, options?: NavigateOptions): NavigateStep;

  /**
   * Reloads the page.
   *
   * @param options - the options
   * @returns a new NavigateStep
   */
  reload(options?: WaitUntilOptions): NavigateStep;

  /**
   * Navigates to the previous page of the history.
   *
   * @param options - the options
   * @returns a new NavigateStep
   */
  goBack(options?: WaitUntilOptions): NavigateStep;

  /**
   * Navigates to the next page of the history.
   *
   * @param options - the options
   * @returns a new NavigateStep
   */
  goForward(options?: WaitUntilOptions): NavigateStep;

  /**
   * Waits for the page to navigate to a URL matching the glob (`**` across path segments, `*` within one), the RegExp
   * (anywhere) or the predicate, then for its load.
   *
   * @param url - the glob, expressed as a Gatling Expression Language string, a RegExp, or a predicate on the URL
   * @param options - the options
   * @returns a new BrowserAction
   */
  waitForURL(url: string | RegExp | ((url: Url) => boolean), options?: WaitUntilOptions): BrowserAction;

  /**
   * Waits for the page to reach the load state, "load" by default.
   *
   * @param state - the load state
   * @param options - the options
   * @returns a new BrowserAction
   */
  waitForLoadState(state?: LoadState, options?: TimeoutOptions): BrowserAction;

  /**
   * Finds elements matching the selector: CSS, XPath when starting with // or .., or a Playwright selector.
   *
   * @param selector - the selector, expressed as a Gatling Expression Language string or a function of the Session
   * @param options - the options
   * @returns a new Locator
   */
  locator(selector: string | SessionTo<string>, options?: FilterOptions): Locator;

  /**
   * The content of the iframe matching the selector.
   *
   * @param selector - the selector, expressed as a Gatling Expression Language string or a function of the Session
   * @returns a new FrameLocator
   */
  frameLocator(selector: string | SessionTo<string>): FrameLocator;

  /**
   * Runs the function in the page and reads its result (awaited when it's a Promise), which saveAs stores in the
   * Session.
   *
   * @param pageFunction - the function, or a JavaScript expression, expressed as a Gatling Expression Language string
   * @param arg - the function's argument: a serializable value (strings are Gatling Expression Language strings), or
   *   a function of the Session computing it
   * @returns a new ExtractStep
   */
  evaluate(pageFunction: PageFunction, arg?: unknown): ExtractStep;

  /**
   * Waits for the function, run in the page, to return a truthy value.
   *
   * @param pageFunction - the function, or a JavaScript expression, expressed as a Gatling Expression Language string
   * @param arg - the function's argument: a serializable value (strings are Gatling Expression Language strings)
   * @param options - the options
   * @returns a new BrowserAction
   */
  waitForFunction(pageFunction: PageFunction, arg?: unknown, options?: WaitForFunctionOptions): BrowserAction;

  /**
   * Waits for a response whose URL matches the glob or the RegExp (anywhere), or that the predicate accepts, to the
   * request one of the actions sends, then runs the step's gatling-http checks on it (check on the returned step).
   * Without a status check, the status must be below 400.
   *
   * Playwright's `const responsePromise = page.waitForResponse(url); await action; await responsePromise;` is written
   * `page.waitForResponse(url, action)`: the wait starts just before the first action and ends once the actions ran
   * and the response arrived.
   *
   * @param urlOrPredicate - the glob, expressed as a Gatling Expression Language string, a RegExp, or a predicate on
   *   the response, which runs on the virtual user's event loop and must not block
   * @param action - the first action that may send the request
   * @param actions - the next actions that may send the request
   * @returns a new ResponseWaitStep
   */
  waitForResponse(
    urlOrPredicate: string | RegExp | ((response: Response) => boolean),
    action: BrowserAction,
    ...actions: BrowserAction[]
  ): ResponseWaitStep;

  /**
   * Waits for a response whose URL matches the glob or the RegExp, or that the predicate accepts, to the request one
   * of the actions sends.
   *
   * @param urlOrPredicate - the glob, expressed as a Gatling Expression Language string, a RegExp, or a predicate on
   *   the response
   * @param options - the options
   * @param action - the first action that may send the request
   * @param actions - the next actions that may send the request
   * @returns a new ResponseWaitStep
   */
  waitForResponse(
    urlOrPredicate: string | RegExp | ((response: Response) => boolean),
    options: TimeoutOptions,
    action: BrowserAction,
    ...actions: BrowserAction[]
  ): ResponseWaitStep;

  /**
   * Waits for the popup one of the actions opens, and its load, then makes it the current page: the next operations,
   * and the next steps, run on it. The actions after the one opening it still run on its opener. When it closes, its
   * opener is the current page again.
   *
   * Playwright's `const popupPromise = page.waitForEvent("popup"); await action; const popup = await popupPromise;`
   * is written `page.waitForEvent("popup", action)`.
   *
   * @param event - "popup"
   * @param action - the first action that may open the popup
   * @param actions - the next actions that may open the popup
   * @returns a new BrowserAction
   */
  waitForEvent(event: "popup", action: BrowserAction, ...actions: BrowserAction[]): BrowserAction;

  /**
   * Waits for the popup one of the actions opens, then makes it the current page.
   *
   * @param event - "popup"
   * @param options - the options
   * @param action - the first action that may open the popup
   * @param actions - the next actions that may open the popup
   * @returns a new BrowserAction
   */
  waitForEvent(
    event: "popup",
    options: TimeoutOptions,
    action: BrowserAction,
    ...actions: BrowserAction[]
  ): BrowserAction;

  /**
   * Waits for the download one of the actions starts, from any page of the user, until it's over: unlike
   * Playwright's, the step ends once the download has completed, not when it starts, and a failed download makes it
   * KO. The file is deleted right after.
   *
   * @param event - "download"
   * @param action - the first action that may start the download
   * @param actions - the next actions that may start the download
   * @returns a new BrowserAction
   */
  waitForEvent(event: "download", action: BrowserAction, ...actions: BrowserAction[]): BrowserAction;

  /**
   * Waits for the download one of the actions starts, until it's over.
   *
   * @param event - "download"
   * @param options - the options
   * @param action - the first action that may start the download
   * @param actions - the next actions that may start the download
   * @returns a new BrowserAction
   */
  waitForEvent(
    event: "download",
    options: TimeoutOptions,
    action: BrowserAction,
    ...actions: BrowserAction[]
  ): BrowserAction;

  /**
   * Answers every JavaScript dialog opened during the step: `page.on("dialog", (dialog) => dialog.dismiss())`.
   * Without a handler, dialogs get the protocol's answer (accepted by default, unlike Playwright). A handler that
   * answers nothing leaves the dialog to the protocol's answer.
   *
   * @param event - "dialog"
   * @param handler - the handler, which runs on the virtual user's event loop: it must not block, and must answer
   *   synchronously (no await before accept or dismiss)
   * @returns a new BrowserStep
   */
  on(event: "dialog", handler: (dialog: Dialog) => void): BrowserStep;

  /**
   * Answers the next JavaScript dialog opened during the step: `page.once("dialog", (dialog) => dialog.accept())`.
   *
   * @param event - "dialog"
   * @param handler - the handler, which runs on the virtual user's event loop: it must not block, and must answer
   *   synchronously (no await before accept or dismiss)
   * @returns a new BrowserStep
   */
  once(event: "dialog", handler: (dialog: Dialog) => void): BrowserStep;
}

const toScript = (pageFunction: PageFunction): string =>
  typeof pageFunction === "function" ? pageFunction.toString() : pageFunction;

// the actions of waitForResponse and waitForEvent, after the options when there are any
const splitOptions = (
  optionsOrAction: TimeoutOptions | BrowserAction,
  actions: BrowserAction[]
): { options: TimeoutOptions | undefined; jvmActions: io.gatling.javaapi.browser.BrowserAction[] } =>
  isWrapper(optionsOrAction)
    ? {
        options: undefined,
        jvmActions: [(optionsOrAction as BrowserAction)._underlying, ...actions.map((a) => a._underlying)]
      }
    : { options: optionsOrAction as TimeoutOptions, jvmActions: actions.map((a) => a._underlying) };

export const wrapPage = (_underlying: JvmPage): Page => {
  // the Java DSL's overloads take the converted arguments, which the generated typings can't express as unions
  const jvm: any = _underlying;
  const navigate = (jvmStep: io.gatling.javaapi.browser.NavigateStep) => wrapNavigateStep(jvmStep);
  return {
    _underlying,
    ...locators(jvm, "Page$"),
    goto: (url: string | SessionTo<string>, options?: NavigateOptions) =>
      navigate(
        jvm.navigate(
          typeof url === "function" ? underlyingSessionTo(url) : url,
          toJvmOptions("Page$NavigateOptions", options)
        )
      ),
    reload: (options?: WaitUntilOptions) => navigate(jvm.reload(toJvmOptions("Page$ReloadOptions", options))),
    goBack: (options?: WaitUntilOptions) => navigate(jvm.goBack(toJvmOptions("Page$GoBackOptions", options))),
    goForward: (options?: WaitUntilOptions) => navigate(jvm.goForward(toJvmOptions("Page$GoForwardOptions", options))),
    waitForURL: (url: string | RegExp | ((url: Url) => boolean), options?: WaitUntilOptions) =>
      wrapBrowserAction(
        jvm.waitForURL(
          url instanceof RegExp
            ? toJvmPattern(url)
            : typeof url === "function"
              ? (href: string) => url(toUrl(href))
              : url,
          toJvmOptions("Page$WaitForURLOptions", options)
        )
      ),
    waitForLoadState: (state?: LoadState, options?: TimeoutOptions) =>
      wrapBrowserAction(
        jvm.waitForLoadState(
          toJvmEnum("LoadState", state ?? "load"),
          toJvmOptions("Page$WaitForLoadStateOptions", options)
        )
      ),
    locator: (selector: string | SessionTo<string>, options?: FilterOptions) =>
      wrapLocator(
        jvm.locator(
          typeof selector === "function" ? underlyingSessionTo(selector) : selector,
          toJvmOptions("Page$LocatorOptions", options)
        )
      ),
    frameLocator: (selector: string | SessionTo<string>) =>
      wrapFrameLocator(jvm.frameLocator(typeof selector === "function" ? underlyingSessionTo(selector) : selector)),
    evaluate: (pageFunction: PageFunction, arg?: unknown) =>
      wrapExtractStep(
        arg === undefined
          ? jvm.evaluate(toScript(pageFunction))
          : typeof arg === "function"
            ? jvm.evaluate(toScript(pageFunction), underlyingSessionToJava(arg as SessionTo<unknown>))
            : jvm.evaluate(toScript(pageFunction), toJvmArg(arg))
      ),
    waitForFunction: (pageFunction: PageFunction, arg?: unknown, options?: WaitForFunctionOptions) =>
      wrapBrowserAction(
        arg === undefined && options === undefined
          ? jvm.waitForFunction(toScript(pageFunction))
          : jvm.waitForFunction(
              toScript(pageFunction),
              arg === undefined ? null : toJvmArg(arg),
              toJvmOptions("Page$WaitForFunctionOptions", options)
            )
      ),
    waitForResponse: (
      urlOrPredicate: string | RegExp | ((response: Response) => boolean),
      optionsOrAction: TimeoutOptions | BrowserAction,
      ...actions: BrowserAction[]
    ): ResponseWaitStep => {
      const { options, jvmActions } = splitOptions(optionsOrAction, actions);
      const url =
        urlOrPredicate instanceof RegExp
          ? toJvmPattern(urlOrPredicate)
          : typeof urlOrPredicate === "function"
            ? (response: JvmResponse) => urlOrPredicate(wrapResponse(response))
            : urlOrPredicate;
      return wrapResponseWaitStep(
        jvm.waitForResponse(url, toJvmOptions("Page$WaitForResponseOptions", options), ...jvmActions)
      );
    },
    waitForEvent: (
      event: "popup" | "download",
      optionsOrAction: TimeoutOptions | BrowserAction,
      ...actions: BrowserAction[]
    ): BrowserAction => {
      const { options, jvmActions } = splitOptions(optionsOrAction, actions);
      switch (event) {
        case "popup":
          return wrapBrowserAction(jvm.waitForPopup(toJvmOptions("Page$WaitForPopupOptions", options), ...jvmActions));
        case "download":
          return wrapBrowserAction(
            jvm.waitForDownload(toJvmOptions("Page$WaitForDownloadOptions", options), ...jvmActions)
          );
        default:
          throw new Error(`Gatling Browser doesn't support waiting for the '${event}' event`);
      }
    },
    on: (event: "dialog", handler: (dialog: Dialog) => void) => {
      if (event !== "dialog") {
        throw new Error(`Gatling Browser doesn't support listening to the '${event}' event`);
      }
      return wrapBrowserStep(jvm.onDialog((dialog: JvmDialog) => handler(wrapDialog(dialog))));
    },
    once: (event: "dialog", handler: (dialog: Dialog) => void) => {
      if (event !== "dialog") {
        throw new Error(`Gatling Browser doesn't support listening to the '${event}' event`);
      }
      return wrapBrowserStep(jvm.onceDialog((dialog: JvmDialog) => handler(wrapDialog(dialog))));
    }
  };
};
