import { asJava } from "@gatling.io/core";
import { BrowserDsl as JvmBrowserDsl } from "@gatling.io/jvm-types";

import { toJvmEnum, toJvmOptions, toJvmPattern, toJvmText, toJvmTexts } from "./jvm";
import { Locator } from "./locator";
import { AriaRole, TextMatch, TimeoutOptions } from "./options";
import { Page } from "./page";
import { BrowserStep, wrapBrowserStep } from "./steps";

import JvmLocatorAssertions = io.gatling.javaapi.browser.LocatorAssertions;
import JvmPageAssertions = io.gatling.javaapi.browser.PageAssertions;

export interface IgnoreCaseOptions extends TimeoutOptions {
  /** Whether to ignore case. When set, overrides the i flag of a RegExp. */
  ignoreCase?: boolean;
}

export interface TextAssertionOptions extends IgnoreCaseOptions {
  /** Whether to use innerText rather than textContent. */
  useInnerText?: boolean;
}

/**
 * Assertions on a locator, like Playwright's `expect(locator)`: they retry until they pass, for the protocol's
 * expectTimeout unless their timeout says otherwise, and make the step KO when they don't.
 */
export interface LocatorAssertions {
  /** The opposite assertions: `expect(locator).not.toBeVisible()`. */
  readonly not: LocatorAssertions;

  /**
   * The element is attached to the DOM.
   *
   * @param options - the options
   * @returns a new BrowserStep
   */
  toBeAttached(options?: TimeoutOptions & { attached?: boolean }): BrowserStep;

  /**
   * The checkbox or radio button is checked.
   *
   * @param options - the options
   * @returns a new BrowserStep
   */
  toBeChecked(options?: TimeoutOptions & { checked?: boolean; indeterminate?: boolean }): BrowserStep;

  /**
   * The element is disabled.
   *
   * @param options - the options
   * @returns a new BrowserStep
   */
  toBeDisabled(options?: TimeoutOptions): BrowserStep;

  /**
   * The element is editable.
   *
   * @param options - the options
   * @returns a new BrowserStep
   */
  toBeEditable(options?: TimeoutOptions & { editable?: boolean }): BrowserStep;

  /**
   * The element is an empty editable element or a DOM node without text.
   *
   * @param options - the options
   * @returns a new BrowserStep
   */
  toBeEmpty(options?: TimeoutOptions): BrowserStep;

  /**
   * The element is enabled.
   *
   * @param options - the options
   * @returns a new BrowserStep
   */
  toBeEnabled(options?: TimeoutOptions & { enabled?: boolean }): BrowserStep;

  /**
   * The element is focused.
   *
   * @param options - the options
   * @returns a new BrowserStep
   */
  toBeFocused(options?: TimeoutOptions): BrowserStep;

  /**
   * The element is hidden or not attached.
   *
   * @param options - the options
   * @returns a new BrowserStep
   */
  toBeHidden(options?: TimeoutOptions): BrowserStep;

  /**
   * The element intersects the viewport.
   *
   * @param options - the options
   * @returns a new BrowserStep
   */
  toBeInViewport(options?: TimeoutOptions & { ratio?: number }): BrowserStep;

  /**
   * The element is visible.
   *
   * @param options - the options
   * @returns a new BrowserStep
   */
  toBeVisible(options?: TimeoutOptions & { visible?: boolean }): BrowserStep;

  /**
   * The element has these classes (space-separated), among others, or each element has the classes at its index.
   *
   * @param expected - the classes, expressed as a Gatling Expression Language string, or one string per element
   * @param options - the options
   * @returns a new BrowserStep
   */
  toContainClass(expected: string | string[], options?: TimeoutOptions): BrowserStep;

  /**
   * The element contains the text, or the elements contain the texts, in order.
   *
   * @param expected - the text, expressed as a Gatling Expression Language string, a RegExp or a function of the
   *   Session, or an array of strings or of RegExps
   * @param options - the options
   * @returns a new BrowserStep
   */
  toContainText(expected: TextMatch | string[] | RegExp[], options?: TextAssertionOptions): BrowserStep;

  /**
   * The element has the accessible description.
   *
   * @param description - the description, expressed as a Gatling Expression Language string, a RegExp or a function
   *   of the Session
   * @param options - the options
   * @returns a new BrowserStep
   */
  toHaveAccessibleDescription(description: TextMatch, options?: IgnoreCaseOptions): BrowserStep;

  /**
   * The element has the accessible error message.
   *
   * @param errorMessage - the error message, expressed as a Gatling Expression Language string, a RegExp or a
   *   function of the Session
   * @param options - the options
   * @returns a new BrowserStep
   */
  toHaveAccessibleErrorMessage(errorMessage: TextMatch, options?: IgnoreCaseOptions): BrowserStep;

  /**
   * The element has the accessible name.
   *
   * @param name - the name, expressed as a Gatling Expression Language string, a RegExp or a function of the Session
   * @param options - the options
   * @returns a new BrowserStep
   */
  toHaveAccessibleName(name: TextMatch, options?: IgnoreCaseOptions): BrowserStep;

  /**
   * The element has the attribute with the value.
   *
   * @param name - the attribute's name
   * @param value - the value, expressed as a Gatling Expression Language string, a RegExp or a function of the
   *   Session
   * @param options - the options
   * @returns a new BrowserStep
   */
  toHaveAttribute(name: string, value: TextMatch, options?: IgnoreCaseOptions): BrowserStep;

  /**
   * The element has exactly these classes, or each element has the classes at its index.
   *
   * @param expected - the classes, expressed as a Gatling Expression Language string, a RegExp or a function of the
   *   Session, or an array of strings or of RegExps
   * @param options - the options
   * @returns a new BrowserStep
   */
  toHaveClass(expected: TextMatch | string[] | RegExp[], options?: TimeoutOptions): BrowserStep;

  /**
   * The locator matches this number of elements.
   *
   * @param count - the number of elements
   * @param options - the options
   * @returns a new BrowserStep
   */
  toHaveCount(count: number, options?: TimeoutOptions): BrowserStep;

  /**
   * The element's computed style has the CSS property with the value.
   *
   * @param name - the CSS property's name
   * @param value - the value, expressed as a Gatling Expression Language string, a RegExp or a function of the
   *   Session
   * @param options - the options
   * @returns a new BrowserStep
   */
  toHaveCSS(name: string, value: TextMatch, options?: TimeoutOptions): BrowserStep;

  /**
   * The element has the id.
   *
   * @param id - the id, expressed as a Gatling Expression Language string, a RegExp or a function of the Session
   * @param options - the options
   * @returns a new BrowserStep
   */
  toHaveId(id: TextMatch, options?: TimeoutOptions): BrowserStep;

  /**
   * The element has the ARIA role.
   *
   * @param role - the role
   * @param options - the options
   * @returns a new BrowserStep
   */
  toHaveRole(role: AriaRole, options?: TimeoutOptions): BrowserStep;

  /**
   * The element has the text, or the elements have the texts, in order.
   *
   * @param expected - the text, expressed as a Gatling Expression Language string, a RegExp or a function of the
   *   Session, or an array of strings or of RegExps
   * @param options - the options
   * @returns a new BrowserStep
   */
  toHaveText(expected: TextMatch | string[] | RegExp[], options?: TextAssertionOptions): BrowserStep;

  /**
   * The input element has the value.
   *
   * @param value - the value, expressed as a Gatling Expression Language string, a RegExp or a function of the
   *   Session
   * @param options - the options
   * @returns a new BrowserStep
   */
  toHaveValue(value: TextMatch, options?: TimeoutOptions): BrowserStep;

  /**
   * The multi-select element has these options selected.
   *
   * @param values - the values, an array of strings or of RegExps
   * @param options - the options
   * @returns a new BrowserStep
   */
  toHaveValues(values: string[] | RegExp[], options?: TimeoutOptions): BrowserStep;
}

/**
 * Assertions on the page, like Playwright's `expect(page)`: they retry until they pass, for the protocol's
 * expectTimeout unless their timeout says otherwise, and make the step KO when they don't.
 */
export interface PageAssertions {
  /** The opposite assertions: `expect(page).not.toHaveURL(url)`. */
  readonly not: PageAssertions;

  /**
   * The page has the title.
   *
   * @param title - the title, expressed as a Gatling Expression Language string, a RegExp or a function of the
   *   Session
   * @param options - the options
   * @returns a new BrowserStep
   */
  toHaveTitle(title: TextMatch, options?: TimeoutOptions): BrowserStep;

  /**
   * The page has the URL.
   *
   * @param url - the URL, expressed as a Gatling Expression Language string or a RegExp
   * @param options - the options
   * @returns a new BrowserStep
   */
  toHaveURL(url: string | RegExp, options?: IgnoreCaseOptions): BrowserStep;
}

const toJvmTextOrTexts = (expected: TextMatch | string[] | RegExp[]): any =>
  Array.isArray(expected) ? toJvmTexts(expected) : toJvmText(expected);

const wrapLocatorAssertions = (_underlying: JvmLocatorAssertions): LocatorAssertions => {
  // the Java DSL's overloads take the converted arguments, which the generated typings can't express as unions
  const jvm: any = _underlying;
  const step = (jvmStep: io.gatling.javaapi.browser.BrowserStep) => wrapBrowserStep(jvmStep);
  const options = (name: string, opts: object | undefined) => toJvmOptions(`LocatorAssertions$${name}`, opts);
  return {
    get not() {
      return wrapLocatorAssertions(_underlying.not());
    },
    toBeAttached: (opts) => step(jvm.isAttached(options("IsAttachedOptions", opts))),
    toBeChecked: (opts) => step(jvm.isChecked(options("IsCheckedOptions", opts))),
    toBeDisabled: (opts) => step(jvm.isDisabled(options("IsDisabledOptions", opts))),
    toBeEditable: (opts) => step(jvm.isEditable(options("IsEditableOptions", opts))),
    toBeEmpty: (opts) => step(jvm.isEmpty(options("IsEmptyOptions", opts))),
    toBeEnabled: (opts) => step(jvm.isEnabled(options("IsEnabledOptions", opts))),
    toBeFocused: (opts) => step(jvm.isFocused(options("IsFocusedOptions", opts))),
    toBeHidden: (opts) => step(jvm.isHidden(options("IsHiddenOptions", opts))),
    toBeInViewport: (opts) => step(jvm.isInViewport(options("IsInViewportOptions", opts))),
    toBeVisible: (opts) => step(jvm.isVisible(options("IsVisibleOptions", opts))),
    toContainClass: (expected, opts) =>
      step(
        jvm.containsClass(Array.isArray(expected) ? asJava(expected) : expected, options("ContainsClassOptions", opts))
      ),
    toContainText: (expected, opts) =>
      step(jvm.containsText(toJvmTextOrTexts(expected), options("ContainsTextOptions", opts))),
    toHaveAccessibleDescription: (description, opts) =>
      step(jvm.hasAccessibleDescription(toJvmText(description), options("HasAccessibleDescriptionOptions", opts))),
    toHaveAccessibleErrorMessage: (errorMessage, opts) =>
      step(jvm.hasAccessibleErrorMessage(toJvmText(errorMessage), options("HasAccessibleErrorMessageOptions", opts))),
    toHaveAccessibleName: (name, opts) =>
      step(jvm.hasAccessibleName(toJvmText(name), options("HasAccessibleNameOptions", opts))),
    toHaveAttribute: (name, value, opts) =>
      step(jvm.hasAttribute(name, toJvmText(value), options("HasAttributeOptions", opts))),
    toHaveClass: (expected, opts) => step(jvm.hasClass(toJvmTextOrTexts(expected), options("HasClassOptions", opts))),
    toHaveCount: (count, opts) => step(jvm.hasCount(count, options("HasCountOptions", opts))),
    toHaveCSS: (name, value, opts) => step(jvm.hasCSS(name, toJvmText(value), options("HasCSSOptions", opts))),
    toHaveId: (id, opts) => step(jvm.hasId(toJvmText(id), options("HasIdOptions", opts))),
    toHaveRole: (role, opts) => step(jvm.hasRole(toJvmEnum("AriaRole", role), options("HasRoleOptions", opts))),
    toHaveText: (expected, opts) => step(jvm.hasText(toJvmTextOrTexts(expected), options("HasTextOptions", opts))),
    toHaveValue: (value, opts) => step(jvm.hasValue(toJvmText(value), options("HasValueOptions", opts))),
    toHaveValues: (values, opts) => step(jvm.hasValues(toJvmTexts(values), options("HasValuesOptions", opts)))
  };
};

const wrapPageAssertions = (_underlying: JvmPageAssertions): PageAssertions => {
  const jvm: any = _underlying;
  return {
    get not() {
      return wrapPageAssertions(_underlying.not());
    },
    toHaveTitle: (title: TextMatch, options?: TimeoutOptions) =>
      wrapBrowserStep(jvm.hasTitle(toJvmText(title), toJvmOptions("PageAssertions$HasTitleOptions", options))),
    toHaveURL: (url: string | RegExp, options?: IgnoreCaseOptions) =>
      wrapBrowserStep(
        jvm.hasURL(
          url instanceof RegExp ? toJvmPattern(url) : url,
          toJvmOptions("PageAssertions$HasURLOptions", options)
        )
      )
  };
};

export interface Expect {
  /**
   * Assertions on a locator, like Playwright's `expect(locator)`: `expect(page.getByText("Done")).toBeVisible()`.
   *
   * @param locator - the locator
   * @returns the assertions
   */
  (locator: Locator): LocatorAssertions;

  /**
   * Assertions on the page, like Playwright's `expect(page)`: `expect(page).toHaveTitle("Shop")`.
   *
   * @param page - the page
   * @returns the assertions
   */
  (page: Page): PageAssertions;
}

const isPage = (value: Locator | Page): value is Page => "goto" in value;

export const expect: Expect = ((value: Locator | Page): LocatorAssertions | PageAssertions =>
  isPage(value)
    ? wrapPageAssertions(JvmBrowserDsl.assertThat(value._underlying))
    : wrapLocatorAssertions(JvmBrowserDsl.assertThat(value._underlying))) as Expect;
