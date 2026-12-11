import { CheckBuilder, Wrapper } from "@gatling.io/core";

import JvmBrowserStep = io.gatling.javaapi.browser.BrowserStep;
import JvmBrowserAction = io.gatling.javaapi.browser.BrowserAction;
import JvmExtractStep = io.gatling.javaapi.browser.ExtractStep;
import JvmNavigateStep = io.gatling.javaapi.browser.NavigateStep;
import JvmResponseWaitStep = io.gatling.javaapi.browser.ResponseWaitStep;

/**
 * What a browser step does: an operation, an assertion or a dialog handler, listed in `browser("name").on(...)`.
 *
 * Unlike Playwright's methods, Gatling Browser's don't return a Promise: they describe what the step does, in order,
 * so there's nothing to await.
 */
export interface BrowserStep extends Wrapper<JvmBrowserStep> {}

/** An operation on the page: a navigation, an action on a locator, a wait... */
export interface BrowserAction extends BrowserStep {
  readonly _underlying: JvmBrowserAction;
}

/**
 * An operation reading a value from the page: textContent, innerText, inputValue, getAttribute, count, evaluate...
 */
export interface ExtractStep extends BrowserStep {
  readonly _underlying: JvmExtractStep;

  /**
   * Stores the value in the Session (none to save is a KO). Only on the step's last operation.
   *
   * @param key - the Session attribute to store the value in
   * @returns a new ExtractStep
   */
  saveAs(key: string): ExtractStep;
}

/** A navigation (goto, reload, goBack, goForward), whose document gatling-http checks can check. */
export interface NavigateStep extends BrowserAction {
  readonly _underlying: JvmNavigateStep;

  /**
   * Runs gatling-http checks (status, header, css, jsonPath...) on the navigation's document. Without a status
   * check, the status must be below 400.
   *
   * @param checks - the checks
   * @returns a new NavigateStep
   */
  check(...checks: CheckBuilder[]): NavigateStep;
}

/** page.waitForResponse, whose response gatling-http checks can check. */
export interface ResponseWaitStep extends BrowserAction {
  readonly _underlying: JvmResponseWaitStep;

  /**
   * Runs gatling-http checks (status, header, jsonPath...) on the response waited for. Without a status check, the
   * status must be below 400.
   *
   * @param checks - the checks
   * @returns a new ResponseWaitStep
   */
  check(...checks: CheckBuilder[]): ResponseWaitStep;
}

export const wrapBrowserStep = (_underlying: JvmBrowserStep): BrowserStep => ({ _underlying });

export const wrapBrowserAction = (_underlying: JvmBrowserAction): BrowserAction => ({ _underlying });

export const wrapExtractStep = (_underlying: JvmExtractStep): ExtractStep => ({
  _underlying,
  saveAs: (key: string): ExtractStep => wrapExtractStep(_underlying.saveAs(key))
});

export const wrapNavigateStep = (_underlying: JvmNavigateStep): NavigateStep => ({
  _underlying,
  check: (...checks: CheckBuilder[]): NavigateStep =>
    wrapNavigateStep(_underlying.check(checks.map((c) => c._underlying)))
});

export const wrapResponseWaitStep = (_underlying: JvmResponseWaitStep): ResponseWaitStep => ({
  _underlying,
  check: (...checks: CheckBuilder[]): ResponseWaitStep =>
    wrapResponseWaitStep(_underlying.check(checks.map((c) => c._underlying)))
});
