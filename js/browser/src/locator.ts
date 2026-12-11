import { SessionTo, Wrapper, underlyingSessionTo } from "@gatling.io/core";

import {
  isWrapper,
  toJvmArg,
  toJvmArray,
  toJvmEnum,
  toJvmFilePayload,
  toJvmOptions,
  toJvmSelectOption,
  toJvmText
} from "./jvm";
import {
  ActionOptions,
  AriaRole,
  CheckOptions,
  ClickOptions,
  DblclickOptions,
  DragToOptions,
  FilePayload,
  FilterOptions,
  GetByRoleOptions,
  GetByTextOptions,
  LocatorFilterOptions,
  PointerOptions,
  PressOptions,
  SelectOption,
  SetInputFilesOptions,
  TextMatch,
  TimeoutOptions,
  WaitForOptions
} from "./options";
import { BrowserAction, ExtractStep, wrapBrowserAction, wrapExtractStep } from "./steps";

import JvmLocator = io.gatling.javaapi.browser.Locator;
import JvmFrameLocator = io.gatling.javaapi.browser.FrameLocator;

/** The locator factories shared by the page, locators and frame locators, as in Playwright. */
export interface Locators {
  /**
   * Locates elements by their ARIA role, ARIA attributes and accessible name: `getByRole("button", { name: "Buy" })`.
   *
   * @param role - the ARIA role
   * @param options - the options
   * @returns a new Locator
   */
  getByRole(role: AriaRole, options?: GetByRoleOptions): Locator;

  /**
   * Locates elements containing the text. Matches a substring, case insensitive and whitespace normalized, unless
   * exact.
   *
   * @param text - the text, expressed as a Gatling Expression Language string, a RegExp or a function of the Session
   * @param options - the options
   * @returns a new Locator
   */
  getByText(text: TextMatch, options?: GetByTextOptions): Locator;

  /**
   * Locates input elements by the text of their label, aria-labelledby element or aria-label.
   *
   * @param text - the text, expressed as a Gatling Expression Language string, a RegExp or a function of the Session
   * @param options - the options
   * @returns a new Locator
   */
  getByLabel(text: TextMatch, options?: GetByTextOptions): Locator;

  /**
   * Locates input elements by their placeholder.
   *
   * @param text - the text, expressed as a Gatling Expression Language string, a RegExp or a function of the Session
   * @param options - the options
   * @returns a new Locator
   */
  getByPlaceholder(text: TextMatch, options?: GetByTextOptions): Locator;

  /**
   * Locates elements, usually images, by their alt text.
   *
   * @param text - the text, expressed as a Gatling Expression Language string, a RegExp or a function of the Session
   * @param options - the options
   * @returns a new Locator
   */
  getByAltText(text: TextMatch, options?: GetByTextOptions): Locator;

  /**
   * Locates elements by their title attribute.
   *
   * @param text - the text, expressed as a Gatling Expression Language string, a RegExp or a function of the Session
   * @param options - the options
   * @returns a new Locator
   */
  getByTitle(text: TextMatch, options?: GetByTextOptions): Locator;

  /**
   * Locates elements by their test id, the data-testid attribute unless the protocol sets testIdAttribute.
   *
   * @param testId - the test id, expressed as a Gatling Expression Language string, a RegExp or a function of the
   *   Session
   * @returns a new Locator
   */
  getByTestId(testId: TextMatch): Locator;
}

/**
 * A way to find elements on the page at any moment, like Playwright's Locator: its actions wait for the element to be
 * actionable, its extractions read a value that saveAs stores in the Session.
 */
export interface Locator extends Locators, Wrapper<JvmLocator> {
  /**
   * The first matching element.
   *
   * @returns a new Locator
   */
  first(): Locator;

  /**
   * The last matching element.
   *
   * @returns a new Locator
   */
  last(): Locator;

  /**
   * The n-th matching element, zero-based.
   *
   * @param index - the index
   * @returns a new Locator
   */
  nth(index: number): Locator;

  /**
   * Finds elements matching the selector (CSS, XPath when starting with // or .., or a Playwright selector) or the
   * locator, inside this locator's.
   *
   * @param selectorOrLocator - the selector, expressed as a Gatling Expression Language string or a function of the
   *   Session, or a locator
   * @param options - the options
   * @returns a new Locator
   */
  locator(selectorOrLocator: string | SessionTo<string> | Locator, options?: FilterOptions): Locator;

  /**
   * Narrows this locator's elements to those matching the options.
   *
   * @param options - the options
   * @returns a new Locator
   */
  filter(options?: LocatorFilterOptions): Locator;

  /**
   * The elements matching both this locator and the other.
   *
   * @param locator - the other locator
   * @returns a new Locator
   */
  and(locator: Locator): Locator;

  /**
   * The elements matching either this locator or the other.
   *
   * @param locator - the other locator
   * @returns a new Locator
   */
  or(locator: Locator): Locator;

  /**
   * The content of the iframe this locator points to.
   *
   * @returns a new FrameLocator
   */
  contentFrame(): FrameLocator;

  /**
   * Clicks the element.
   *
   * @param options - the options
   * @returns a new BrowserAction
   */
  click(options?: ClickOptions): BrowserAction;

  /**
   * Double-clicks the element.
   *
   * @param options - the options
   * @returns a new BrowserAction
   */
  dblclick(options?: DblclickOptions): BrowserAction;

  /**
   * Hovers over the element.
   *
   * @param options - the options
   * @returns a new BrowserAction
   */
  hover(options?: PointerOptions): BrowserAction;

  /**
   * Fills the input, textarea or contenteditable element.
   *
   * @param value - the value, expressed as a Gatling Expression Language string or a function of the Session
   * @param options - the options
   * @returns a new BrowserAction
   */
  fill(value: string | SessionTo<string>, options?: ActionOptions): BrowserAction;

  /**
   * Clears the input field.
   *
   * @param options - the options
   * @returns a new BrowserAction
   */
  clear(options?: ActionOptions): BrowserAction;

  /**
   * Focuses the element and presses a key or a combination, such as "Enter" or "Control+A".
   *
   * @param key - the key, expressed as a Gatling Expression Language string or a function of the Session
   * @param options - the options
   * @returns a new BrowserAction
   */
  press(key: string | SessionTo<string>, options?: PressOptions): BrowserAction;

  /**
   * Focuses the element and types the text, one key at a time.
   *
   * @param text - the text, expressed as a Gatling Expression Language string or a function of the Session
   * @param options - the options
   * @returns a new BrowserAction
   */
  pressSequentially(text: string | SessionTo<string>, options?: PressOptions): BrowserAction;

  /**
   * Checks the checkbox or radio button.
   *
   * @param options - the options
   * @returns a new BrowserAction
   */
  check(options?: CheckOptions): BrowserAction;

  /**
   * Unchecks the checkbox.
   *
   * @param options - the options
   * @returns a new BrowserAction
   */
  uncheck(options?: CheckOptions): BrowserAction;

  /**
   * Checks or unchecks the checkbox or radio button.
   *
   * @param checked - whether to check it
   * @param options - the options
   * @returns a new BrowserAction
   */
  setChecked(checked: boolean, options?: CheckOptions): BrowserAction;

  /**
   * Selects options of the select element, by value or label for strings.
   *
   * @param values - the options, strings expressed as Gatling Expression Language strings (or a function of the
   *   Session for a single one)
   * @param options - the options
   * @returns a new BrowserAction
   */
  selectOption(
    values: string | SessionTo<string> | string[] | SelectOption | SelectOption[],
    options?: ActionOptions
  ): BrowserAction;

  /**
   * Sets the files of the file input: file paths, or files built in memory.
   *
   * @param files - the files, paths expressed as Gatling Expression Language strings (or a function of the Session
   *   for a single one)
   * @param options - the options
   * @returns a new BrowserAction
   */
  setInputFiles(
    files: string | SessionTo<string> | string[] | FilePayload | FilePayload[],
    options?: SetInputFilesOptions
  ): BrowserAction;

  /**
   * Drags the element to the target element.
   *
   * @param target - the target
   * @param options - the options
   * @returns a new BrowserAction
   */
  dragTo(target: Locator, options?: DragToOptions): BrowserAction;

  /**
   * Focuses the element.
   *
   * @param options - the options
   * @returns a new BrowserAction
   */
  focus(options?: TimeoutOptions): BrowserAction;

  /**
   * Dispatches a DOM event on the element, such as "click".
   *
   * @param type - the event type
   * @param eventInit - the event's properties
   * @param options - the options
   * @returns a new BrowserAction
   */
  dispatchEvent(type: string, eventInit?: object, options?: TimeoutOptions): BrowserAction;

  /**
   * Scrolls the element into view, unless it's already visible.
   *
   * @param options - the options
   * @returns a new BrowserAction
   */
  scrollIntoViewIfNeeded(options?: TimeoutOptions): BrowserAction;

  /**
   * Waits for the element to be in the state, "visible" by default.
   *
   * @param options - the options
   * @returns a new BrowserAction
   */
  waitFor(options?: WaitForOptions): BrowserAction;

  /**
   * The number of matching elements, without waiting for any.
   *
   * @returns a new ExtractStep
   */
  count(): ExtractStep;

  /**
   * The element's textContent.
   *
   * @param options - the options
   * @returns a new ExtractStep
   */
  textContent(options?: TimeoutOptions): ExtractStep;

  /**
   * The element's innerText.
   *
   * @param options - the options
   * @returns a new ExtractStep
   */
  innerText(options?: TimeoutOptions): ExtractStep;

  /**
   * The value of the input, textarea or select element.
   *
   * @param options - the options
   * @returns a new ExtractStep
   */
  inputValue(options?: TimeoutOptions): ExtractStep;

  /**
   * The value of the element's attribute.
   *
   * @param name - the attribute's name, expressed as a Gatling Expression Language string or a function of the
   *   Session
   * @param options - the options
   * @returns a new ExtractStep
   */
  getAttribute(name: string | SessionTo<string>, options?: TimeoutOptions): ExtractStep;
}

/** The content of an iframe, like Playwright's FrameLocator. */
export interface FrameLocator extends Locators, Wrapper<JvmFrameLocator> {
  /**
   * The iframe element this frame locator points to.
   *
   * @returns a new Locator
   */
  owner(): Locator;

  /**
   * Finds elements matching the selector or the locator, inside the iframe.
   *
   * @param selectorOrLocator - the selector, expressed as a Gatling Expression Language string or a function of the
   *   Session, or a locator
   * @returns a new Locator
   */
  locator(selectorOrLocator: string | SessionTo<string> | Locator): Locator;
}

interface JvmLocators {
  getByRole(role: any, options: any): JvmLocator;
  getByText(text: any, options: any): JvmLocator;
  getByLabel(text: any, options: any): JvmLocator;
  getByPlaceholder(text: any, options: any): JvmLocator;
  getByAltText(text: any, options: any): JvmLocator;
  getByTitle(text: any, options: any): JvmLocator;
  getByTestId(testId: any): JvmLocator;
}

/**
 * The getBy* factories of a page, locator or frame locator.
 *
 * @param jvm - the Java page, locator or frame locator
 * @param prefix - the prefix of its option classes: "Page$", "Locator$" or "FrameLocator$"
 */
export const locators = (jvm: JvmLocators, prefix: string): Locators => ({
  getByRole: (role: AriaRole, options?: GetByRoleOptions): Locator =>
    wrapLocator(jvm.getByRole(toJvmEnum("AriaRole", role), toJvmOptions(`${prefix}GetByRoleOptions`, options))),
  getByText: (text: TextMatch, options?: GetByTextOptions): Locator =>
    wrapLocator(jvm.getByText(toJvmText(text), toJvmOptions(`${prefix}GetByTextOptions`, options))),
  getByLabel: (text: TextMatch, options?: GetByTextOptions): Locator =>
    wrapLocator(jvm.getByLabel(toJvmText(text), toJvmOptions(`${prefix}GetByLabelOptions`, options))),
  getByPlaceholder: (text: TextMatch, options?: GetByTextOptions): Locator =>
    wrapLocator(jvm.getByPlaceholder(toJvmText(text), toJvmOptions(`${prefix}GetByPlaceholderOptions`, options))),
  getByAltText: (text: TextMatch, options?: GetByTextOptions): Locator =>
    wrapLocator(jvm.getByAltText(toJvmText(text), toJvmOptions(`${prefix}GetByAltTextOptions`, options))),
  getByTitle: (text: TextMatch, options?: GetByTextOptions): Locator =>
    wrapLocator(jvm.getByTitle(toJvmText(text), toJvmOptions(`${prefix}GetByTitleOptions`, options))),
  getByTestId: (testId: TextMatch): Locator => wrapLocator(jvm.getByTestId(toJvmText(testId)))
});

/** A selector or a locator, as the Java DSL's locator overloads take it. */
export const toJvmSelectorOrLocator = (selectorOrLocator: string | SessionTo<string> | Locator): any =>
  isWrapper(selectorOrLocator)
    ? selectorOrLocator._underlying
    : typeof selectorOrLocator === "function"
      ? underlyingSessionTo(selectorOrLocator)
      : selectorOrLocator;

const toJvmSelectValues = (values: string | SessionTo<string> | string[] | SelectOption | SelectOption[]): any => {
  if (typeof values === "string") {
    return values;
  } else if (typeof values === "function") {
    return underlyingSessionTo(values);
  } else if (Array.isArray(values)) {
    if (values.every((v) => typeof v === "string")) {
      return toJvmArray(values, "java.lang.String");
    } else if (values.every((v) => typeof v === "object")) {
      return toJvmArray((values as SelectOption[]).map(toJvmSelectOption), "io.gatling.javaapi.browser.SelectOption");
    } else {
      throw new Error("Expected only strings or only option objects, Gatling Browser doesn't support a mix of both");
    }
  } else {
    return toJvmSelectOption(values);
  }
};

const toJvmFiles = (files: string | SessionTo<string> | string[] | FilePayload | FilePayload[]): any => {
  if (typeof files === "string") {
    return files;
  } else if (typeof files === "function") {
    return underlyingSessionTo(files);
  } else if (Array.isArray(files)) {
    if (files.every((f) => typeof f === "string")) {
      return toJvmArray(files, "java.lang.String");
    } else if (files.every((f) => typeof f === "object")) {
      return toJvmArray((files as FilePayload[]).map(toJvmFilePayload), "io.gatling.javaapi.browser.FilePayload");
    } else {
      throw new Error("Expected only paths or only file payloads, Gatling Browser doesn't support a mix of both");
    }
  } else {
    return toJvmFilePayload(files);
  }
};

export const wrapLocator = (_underlying: JvmLocator): Locator => {
  // the Java DSL's overloads take the converted arguments, which the generated typings can't express as unions
  const jvm: any = _underlying;
  const action = (jvmAction: io.gatling.javaapi.browser.BrowserAction) => wrapBrowserAction(jvmAction);
  return {
    _underlying,
    ...locators(jvm, "Locator$"),
    first: () => wrapLocator(_underlying.first()),
    last: () => wrapLocator(_underlying.last()),
    nth: (index: number) => wrapLocator(_underlying.nth(index)),
    locator: (selectorOrLocator: string | SessionTo<string> | Locator, options?: FilterOptions) =>
      wrapLocator(
        jvm.locator(toJvmSelectorOrLocator(selectorOrLocator), toJvmOptions("Locator$LocatorOptions", options))
      ),
    filter: (options?: LocatorFilterOptions) => wrapLocator(jvm.filter(toJvmOptions("Locator$FilterOptions", options))),
    and: (locator: Locator) => wrapLocator(_underlying.and(locator._underlying)),
    or: (locator: Locator) => wrapLocator(_underlying.or(locator._underlying)),
    contentFrame: () => wrapFrameLocator(_underlying.contentFrame()),
    click: (options?: ClickOptions) => action(jvm.click(toJvmOptions("Locator$ClickOptions", options))),
    dblclick: (options?: DblclickOptions) => action(jvm.dblclick(toJvmOptions("Locator$DblclickOptions", options))),
    hover: (options?: PointerOptions) => action(jvm.hover(toJvmOptions("Locator$HoverOptions", options))),
    fill: (value: string | SessionTo<string>, options?: ActionOptions) =>
      action(jvm.fill(toJvmText(value), toJvmOptions("Locator$FillOptions", options))),
    clear: (options?: ActionOptions) => action(jvm.clear(toJvmOptions("Locator$ClearOptions", options))),
    press: (key: string | SessionTo<string>, options?: PressOptions) =>
      action(jvm.press(toJvmText(key), toJvmOptions("Locator$PressOptions", options))),
    pressSequentially: (text: string | SessionTo<string>, options?: PressOptions) =>
      action(jvm.pressSequentially(toJvmText(text), toJvmOptions("Locator$PressSequentiallyOptions", options))),
    check: (options?: CheckOptions) => action(jvm.check(toJvmOptions("Locator$CheckOptions", options))),
    uncheck: (options?: CheckOptions) => action(jvm.uncheck(toJvmOptions("Locator$UncheckOptions", options))),
    setChecked: (checked: boolean, options?: CheckOptions) =>
      action(jvm.setChecked(checked, toJvmOptions("Locator$SetCheckedOptions", options))),
    selectOption: (
      values: string | SessionTo<string> | string[] | SelectOption | SelectOption[],
      options?: ActionOptions
    ) => action(jvm.selectOption(toJvmSelectValues(values), toJvmOptions("Locator$SelectOptionOptions", options))),
    setInputFiles: (
      files: string | SessionTo<string> | string[] | FilePayload | FilePayload[],
      options?: SetInputFilesOptions
    ) => action(jvm.setInputFiles(toJvmFiles(files), toJvmOptions("Locator$SetInputFilesOptions", options))),
    dragTo: (target: Locator, options?: DragToOptions) =>
      action(jvm.dragTo(target._underlying, toJvmOptions("Locator$DragToOptions", options))),
    focus: (options?: TimeoutOptions) => action(jvm.focus(toJvmOptions("Locator$FocusOptions", options))),
    dispatchEvent: (type: string, eventInit?: object, options?: TimeoutOptions) =>
      action(
        jvm.dispatchEvent(
          type,
          // same event as without any: properties default to undefined
          toJvmArg(eventInit ?? {}),
          toJvmOptions("Locator$DispatchEventOptions", options)
        )
      ),
    scrollIntoViewIfNeeded: (options?: TimeoutOptions) =>
      action(jvm.scrollIntoViewIfNeeded(toJvmOptions("Locator$ScrollIntoViewIfNeededOptions", options))),
    waitFor: (options?: WaitForOptions) => action(jvm.waitFor(toJvmOptions("Locator$WaitForOptions", options))),
    count: () => wrapExtractStep(_underlying.count()),
    textContent: (options?: TimeoutOptions) =>
      wrapExtractStep(jvm.textContent(toJvmOptions("Locator$TextContentOptions", options))),
    innerText: (options?: TimeoutOptions) =>
      wrapExtractStep(jvm.innerText(toJvmOptions("Locator$InnerTextOptions", options))),
    inputValue: (options?: TimeoutOptions) =>
      wrapExtractStep(jvm.inputValue(toJvmOptions("Locator$InputValueOptions", options))),
    getAttribute: (name: string | SessionTo<string>, options?: TimeoutOptions) =>
      wrapExtractStep(jvm.getAttribute(toJvmText(name), toJvmOptions("Locator$GetAttributeOptions", options)))
  };
};

export const wrapFrameLocator = (_underlying: JvmFrameLocator): FrameLocator => {
  const jvm: any = _underlying;
  return {
    _underlying,
    ...locators(jvm, "FrameLocator$"),
    owner: () => wrapLocator(_underlying.owner()),
    locator: (selectorOrLocator: string | SessionTo<string> | Locator) =>
      wrapLocator(jvm.locator(toJvmSelectorOrLocator(selectorOrLocator)))
  };
};
