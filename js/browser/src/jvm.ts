import { SessionTo, Wrapper, asJava, underlyingSessionTo } from "@gatling.io/core";

// Conversions from Playwright for JavaScript's argument shapes (option objects, string literal unions, RegExps) to the
// Gatling Browser Java DSL's (option classes with setters, enums, java.util.regex.Pattern). Internal: not exported by
// the package.

const Pattern = Java.type<any>("java.util.regex.Pattern");
const ArrayList = Java.type<any>("java.util.ArrayList");
const Position = Java.type<any>("io.gatling.javaapi.browser.Position");
const FilePayload = Java.type<any>("io.gatling.javaapi.browser.FilePayload");
const SelectOption = Java.type<any>("io.gatling.javaapi.browser.SelectOption");
// GraalJS's Java.to, which the jvm-types don't declare
const javaTo = (values: unknown[], type: string): unknown =>
  (Java as unknown as { to(values: unknown[], type: string): unknown }).to(values, type);

/**
 * A JavaScript RegExp as a Java Pattern. The Java DSL turns the Pattern back into the RegExp's source and flags, so
 * selectors are the ones Playwright for JavaScript builds. Only the i, m and s flags change what a RegExp matches
 * there, so the other ones are dropped.
 */
export const toJvmPattern = (regex: RegExp): unknown => {
  let flags = 0;
  if (regex.flags.includes("i")) {
    flags |= Pattern.CASE_INSENSITIVE;
  }
  if (regex.flags.includes("m")) {
    flags |= Pattern.MULTILINE;
  }
  if (regex.flags.includes("s")) {
    flags |= Pattern.DOTALL;
  }
  return Pattern.compile(regex.source, flags);
};

/** A Gatling Expression Language string, a RegExp or a function of the Session, as the Java DSL takes them. */
export const toJvmText = (value: string | RegExp | SessionTo<string>): any =>
  value instanceof RegExp ? toJvmPattern(value) : typeof value === "function" ? underlyingSessionTo(value) : value;

/**
 * A JavaScript array as a Java array of the given type, for the Java DSL's overloads taking arrays of different types
 * (String[] and Pattern[]...), between which GraalJS can't choose for a JavaScript array.
 */
export const toJvmArray = (values: unknown[], elementClass: string): any => javaTo(values, `${elementClass}[]`);

/** Strings and RegExps, as the Java DSL's String[] or Pattern[] overloads take them (no mix, like the Java DSL). */
export const toJvmTexts = (values: string[] | RegExp[]): any => {
  if (values.every((v) => typeof v === "string")) {
    return toJvmArray(values, "java.lang.String");
  } else if (values.every((v) => v instanceof RegExp)) {
    return toJvmArray((values as RegExp[]).map(toJvmPattern), "java.util.regex.Pattern");
  } else {
    throw new Error("Expected only strings or only RegExps, Gatling Browser doesn't support a mix of both");
  }
};

/**
 * A Playwright for JavaScript string literal (for example "button", "domcontentloaded" or "no-preference") as the
 * constant of the Java DSL's enum of the same name.
 */
export const toJvmEnum = (enumName: string, value: string): any => {
  const constant = Java.type<any>(`io.gatling.javaapi.browser.${enumName}`)[value.toUpperCase().replace(/-/g, "_")];
  if (constant === undefined) {
    throw new Error(`Unknown ${enumName} '${value}'`);
  }
  return constant;
};

const toJvmPosition = (position: { x: number; y: number }): any => new Position(position.x, position.y);

const toJvmList = (values: unknown[]): any => {
  const list = new ArrayList();
  for (const value of values) {
    list.add(value);
  }
  return list;
};

/** A Playwright for JavaScript file payload, whose buffer is a Buffer or any array of bytes (0 to 255). */
export const toJvmFilePayload = (file: { name: string; mimeType: string; buffer: ArrayLike<number> }): any =>
  new FilePayload(
    file.name,
    file.mimeType,
    // Java bytes are signed
    javaTo(
      Array.from(file.buffer, (b) => (b > 127 ? b - 256 : b)),
      "byte[]"
    )
  );

/** A Playwright for JavaScript select option ({ value }, { label } or { index }). */
export const toJvmSelectOption = (option: { value?: string; label?: string; index?: number }): any => {
  let jvmOption = new SelectOption();
  if (option.value !== undefined) {
    jvmOption = jvmOption.setValue(option.value);
  }
  if (option.label !== undefined) {
    jvmOption = jvmOption.setLabel(option.label);
  }
  if (option.index !== undefined) {
    jvmOption = jvmOption.setIndex(option.index);
  }
  return jvmOption;
};

/** A value passed to the page (evaluate's arg), as Java collections: they're read on Gatling's threads. */
export const toJvmArg = (arg: unknown): any => asJava(arg);

type Converter = (value: any) => unknown;

const underlying: Converter = (value: Wrapper<unknown>) => value._underlying;

// Options have the same meaning whichever method takes them, hence one table
const converters: Record<string, Converter> = {
  button: (value: string) => toJvmEnum("MouseButton", value),
  description: toJvmText,
  has: underlying,
  hasNot: underlying,
  hasNotText: toJvmText,
  hasText: toJvmText,
  modifiers: (values: string[]) => toJvmList(values.map((value) => toJvmEnum("KeyboardModifier", value))),
  name: toJvmText,
  position: toJvmPosition,
  sourcePosition: toJvmPosition,
  state: (value: string) => toJvmEnum("WaitForSelectorState", value),
  targetPosition: toJvmPosition,
  waitUntil: (value: string) => toJvmEnum("WaitUntilState", value)
};

// Playwright for JavaScript's option names whose Java DSL setter is named otherwise
const setterNames: Record<string, string> = {
  polling: "setPollingInterval"
};

/**
 * A Playwright for JavaScript option object as the given option class of the Java DSL, calling the setter of each
 * option that's set, for example `{ name: "Buy", exact: true }` → `new Page.GetByRoleOptions().setName("Buy")
 * .setExact(true)`.
 *
 * @param className - the option class, relative to the io.gatling.javaapi.browser package, for example
 *   "Page$GetByRoleOptions"
 * @param options - the options, possibly undefined
 */
export const toJvmOptions = (className: string, options: object | undefined): any => {
  const OptionsClass = Java.type<any>(`io.gatling.javaapi.browser.${className}`);
  let jvmOptions = new OptionsClass();
  if (options !== undefined) {
    for (const [key, value] of Object.entries(options)) {
      if (value === undefined) {
        continue;
      }
      const setter = setterNames[key] ?? `set${key.charAt(0).toUpperCase()}${key.slice(1)}`;
      if (typeof jvmOptions[setter] !== "function") {
        throw new Error(`Gatling Browser doesn't support the option '${key}' here`);
      }
      const converter = converters[key];
      jvmOptions = jvmOptions[setter](converter !== undefined ? converter(value) : value);
    }
  }
  return jvmOptions;
};

/** Whether `value` is one of the DSL's wrappers (an operation, a locator...) rather than an option object. */
export const isWrapper = (value: unknown): value is Wrapper<unknown> =>
  typeof value === "object" && value !== null && "_underlying" in value;
