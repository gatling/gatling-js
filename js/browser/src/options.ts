import { SessionTo } from "@gatling.io/core";

import type { Locator } from "./locator";

// Playwright for JavaScript's argument types, restricted to what Gatling Browser supports. Strings are Gatling
// Expression Language strings, and most text arguments also accept a function of the Session, like the Java DSL.

/** An ARIA role, as Playwright's getByRole takes it. */
export type AriaRole =
  | "alert"
  | "alertdialog"
  | "application"
  | "article"
  | "banner"
  | "blockquote"
  | "button"
  | "caption"
  | "cell"
  | "checkbox"
  | "code"
  | "columnheader"
  | "combobox"
  | "complementary"
  | "contentinfo"
  | "definition"
  | "deletion"
  | "dialog"
  | "directory"
  | "document"
  | "emphasis"
  | "feed"
  | "figure"
  | "form"
  | "generic"
  | "grid"
  | "gridcell"
  | "group"
  | "heading"
  | "img"
  | "insertion"
  | "link"
  | "list"
  | "listbox"
  | "listitem"
  | "log"
  | "main"
  | "marquee"
  | "math"
  | "meter"
  | "menu"
  | "menubar"
  | "menuitem"
  | "menuitemcheckbox"
  | "menuitemradio"
  | "navigation"
  | "none"
  | "note"
  | "option"
  | "paragraph"
  | "presentation"
  | "progressbar"
  | "radio"
  | "radiogroup"
  | "region"
  | "row"
  | "rowgroup"
  | "rowheader"
  | "scrollbar"
  | "search"
  | "searchbox"
  | "separator"
  | "slider"
  | "spinbutton"
  | "status"
  | "strong"
  | "subscript"
  | "superscript"
  | "switch"
  | "tab"
  | "table"
  | "tablist"
  | "tabpanel"
  | "term"
  | "textbox"
  | "time"
  | "timer"
  | "toolbar"
  | "tooltip"
  | "tree"
  | "treegrid"
  | "treeitem";

/** A text to match: a Gatling Expression Language string, a RegExp, or a function of the Session. */
export type TextMatch = string | RegExp | SessionTo<string>;

/** A load state, as Playwright's waitForLoadState takes it. */
export type LoadState = "load" | "domcontentloaded" | "networkidle";

/** When a navigation is considered over, as Playwright's goto takes it. */
export type WaitUntilState = "load" | "domcontentloaded" | "networkidle" | "commit";

/** A mouse button. */
export type MouseButton = "left" | "right" | "middle";

/** A modifier key held during an action. ControlOrMeta is Meta on macOS, Control elsewhere. */
export type KeyboardModifier = "Alt" | "Control" | "ControlOrMeta" | "Meta" | "Shift";

/** A color scheme, for the browser protocol. */
export type ColorScheme = "light" | "dark" | "no-preference";

/** A point, relative to the top left corner of the element's padding box. */
export interface Position {
  x: number;
  y: number;
}

/** A file to upload, built in memory, as Playwright's setInputFiles takes it. */
export interface FilePayload {
  /** The file name. */
  name: string;
  /** The file type. */
  mimeType: string;
  /** The file's content: a Buffer, or an array of bytes (0 to 255). */
  buffer: ArrayLike<number>;
}

/** An option of a select element, by value, label or index. */
export interface SelectOption {
  value?: string;
  label?: string;
  index?: number;
}

export interface TimeoutOptions {
  /** Maximum time in milliseconds. Defaults to the protocol's defaultTimeout (or expectTimeout for assertions). */
  timeout?: number;
}

export interface FilterOptions {
  /** Matches elements containing an element that matches this inner locator, relative to the outer one. */
  has?: Locator;
  /** Matches elements not containing an element that matches this inner locator. */
  hasNot?: Locator;
  /** Matches elements containing this text somewhere inside, possibly in a child element. Case insensitive. */
  hasText?: TextMatch;
  /** Matches elements not containing this text. */
  hasNotText?: TextMatch;
}

export interface LocatorFilterOptions extends FilterOptions {
  /** Only matches visible or invisible elements. */
  visible?: boolean;
}

export interface GetByRoleOptions {
  /** aria-checked or native checkbox state. */
  checked?: boolean;
  /** The accessible description. */
  description?: TextMatch;
  /** aria-disabled or native disabled state. */
  disabled?: boolean;
  /** Whether name (and description) match exactly: case sensitive, whole string. Ignored for RegExps. */
  exact?: boolean;
  /** aria-expanded state. */
  expanded?: boolean;
  /** Whether hidden elements match. */
  includeHidden?: boolean;
  /** aria-level, for headings, list items, rows... */
  level?: number;
  /** The accessible name. Case insensitive and substring by default, see exact. */
  name?: TextMatch;
  /** aria-pressed state. */
  pressed?: boolean;
  /** aria-selected state. */
  selected?: boolean;
}

export interface GetByTextOptions {
  /** Whether to find an exact match: case sensitive, whole string. Ignored for RegExps. */
  exact?: boolean;
}

export interface NavigateOptions extends TimeoutOptions {
  /** The Referer header, unless set with the protocol's extraHTTPHeaders. */
  referer?: string;
  /** When the navigation is considered over, "load" by default. */
  waitUntil?: WaitUntilState;
}

export interface WaitUntilOptions extends TimeoutOptions {
  /** When the navigation is considered over, "load" by default. */
  waitUntil?: WaitUntilState;
}

export interface WaitForFunctionOptions extends TimeoutOptions {
  /** The polling interval in milliseconds. Polls on requestAnimationFrame when unset. */
  polling?: number;
}

export interface ActionOptions extends TimeoutOptions {
  /** Whether to bypass the actionability checks. */
  force?: boolean;
  /** Deprecated in Playwright: has no effect. */
  noWaitAfter?: boolean;
}

export interface PointerOptions extends ActionOptions {
  /** Modifier keys to press during the action. */
  modifiers?: KeyboardModifier[];
  /** Where to act, relative to the element. Defaults to a visible point of it. */
  position?: Position;
  /** Only performs the actionability checks, not the action. */
  trial?: boolean;
}

export interface ClickOptions extends PointerOptions {
  /** Defaults to "left". */
  button?: MouseButton;
  /** Defaults to 1. */
  clickCount?: number;
  /** Time to wait between mousedown and mouseup, in milliseconds. */
  delay?: number;
  /** The number of mousemove events, interpolated from the current mouse position. */
  steps?: number;
}

export interface DblclickOptions extends PointerOptions {
  /** Defaults to "left". */
  button?: MouseButton;
  /** Time to wait between mousedown and mouseup, in milliseconds. */
  delay?: number;
  /** The number of mousemove events, interpolated from the current mouse position. */
  steps?: number;
}

export interface CheckOptions extends ActionOptions {
  /** Where to click, relative to the element. */
  position?: Position;
  /** Only performs the actionability checks, not the action. */
  trial?: boolean;
}

export interface PressOptions extends TimeoutOptions {
  /** Time to wait between keydown and keyup, in milliseconds. */
  delay?: number;
  /** Deprecated in Playwright: has no effect. */
  noWaitAfter?: boolean;
}

export interface DragToOptions extends ActionOptions {
  /** Where to grab the source element, relative to it. */
  sourcePosition?: Position;
  /** The number of mousemove events. */
  steps?: number;
  /** Where to drop on the target element, relative to it. */
  targetPosition?: Position;
  /** Only performs the actionability checks, not the action. */
  trial?: boolean;
}

export interface SetInputFilesOptions extends TimeoutOptions {
  /** Deprecated in Playwright: has no effect. */
  noWaitAfter?: boolean;
}

export interface WaitForOptions extends TimeoutOptions {
  /** The state to wait for, "visible" by default. */
  state?: "attached" | "detached" | "visible" | "hidden";
}
