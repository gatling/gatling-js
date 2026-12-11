import { SessionTo, underlyingSessionTo } from "@gatling.io/core";

import JvmDialog = io.gatling.javaapi.browser.Dialog;
import JvmRequest = io.gatling.javaapi.browser.Request;
import JvmResponse = io.gatling.javaapi.browser.Response;

const URI = Java.type<any>("java.net.URI");

/**
 * A request sent by the page, like Playwright's Request. Its methods aren't async: they return the value directly.
 */
export interface Request {
  /** The URL. */
  url(): string;
  /** The method: GET, POST... */
  method(): string;
  /** The body, null when none. */
  postData(): string | null;
  /** The headers, with lower case names. */
  headers(): Record<string, string>;
  /** The header's value, null when absent. */
  headerValue(name: string): string | null;
  /** How the page uses the resource: document, stylesheet, image, fetch, xhr... */
  resourceType(): string;
}

/**
 * A response received by the page, like Playwright's Response, without its body: check it with gatling-http checks
 * (check on page.waitForResponse). Its methods aren't async: they return the value directly.
 */
export interface Response {
  /** The URL. */
  url(): string;
  /** The status code. */
  status(): number;
  /** The status text. */
  statusText(): string;
  /** Whether the status is 2xx. */
  ok(): boolean;
  /** The headers, with lower case names. */
  headers(): Record<string, string>;
  /** The header's value, null when absent. */
  headerValue(name: string): string | null;
  /** The request. */
  request(): Request;
}

/**
 * A JavaScript dialog (alert, confirm, prompt, beforeunload), like Playwright's Dialog. Answering isn't async here.
 */
export interface Dialog {
  /** The dialog type: alert, beforeunload, confirm or prompt. */
  type(): string;
  /** The message. */
  message(): string;
  /** The prompt's default value, empty for other dialogs. */
  defaultValue(): string;
  /**
   * Accepts the dialog.
   *
   * @param promptText - the text to enter in a prompt, expressed as a Gatling Expression Language string or a
   *   function of the Session
   */
  accept(promptText?: string | SessionTo<string>): void;
  /** Dismisses the dialog. */
  dismiss(): void;
}

/**
 * A URL, as Playwright gives it to waitForURL's predicates: the members of a WHATWG URL that don't need a full URL
 * parser (GraalJS has no URL class).
 */
export interface Url {
  readonly href: string;
  readonly origin: string;
  readonly protocol: string;
  readonly host: string;
  readonly hostname: string;
  readonly port: string;
  readonly pathname: string;
  readonly search: string;
  readonly hash: string;
  readonly searchParams: {
    get(name: string): string | null;
    getAll(name: string): string[];
    has(name: string): boolean;
  };
  toString(): string;
}

const toRecord = (map: java.util.Map<string, string>): Record<string, string> => {
  const record: Record<string, string> = {};
  const entries = (map as any).entrySet().iterator();
  while (entries.hasNext()) {
    const entry = entries.next();
    record[entry.getKey()] = entry.getValue();
  }
  return record;
};

const wrapRequest = (jvm: JvmRequest): Request => ({
  url: () => jvm.url(),
  method: () => jvm.method(),
  postData: () => jvm.postData() ?? null,
  headers: () => toRecord(jvm.headers()),
  headerValue: (name: string) => jvm.headerValue(name) ?? null,
  resourceType: () => jvm.resourceType()
});

export const wrapResponse = (jvm: JvmResponse): Response => ({
  url: () => jvm.url(),
  status: () => jvm.status(),
  statusText: () => jvm.statusText(),
  ok: () => jvm.ok(),
  headers: () => toRecord(jvm.headers()),
  headerValue: (name: string) => jvm.headerValue(name) ?? null,
  request: () => wrapRequest(jvm.request())
});

export const wrapDialog = (jvm: JvmDialog): Dialog => ({
  type: () => jvm.type(),
  message: () => jvm.message(),
  defaultValue: () => jvm.defaultValue(),
  accept: (promptText?: string | SessionTo<string>) => {
    if (promptText === undefined) {
      jvm.accept();
    } else if (typeof promptText === "function") {
      (jvm as any).accept(underlyingSessionTo(promptText));
    } else {
      jvm.accept(promptText);
    }
  },
  dismiss: () => jvm.dismiss()
});

const decode = (s: string): string => decodeURIComponent(s.replace(/\+/g, " "));

export const toUrl = (href: string): Url => {
  const uri = URI.create(href);
  const scheme: string = uri.getScheme() ?? "";
  const hostname: string = uri.getHost() ?? "";
  const port: string = uri.getPort() === -1 ? "" : `${uri.getPort()}`;
  const host = port === "" ? hostname : `${hostname}:${port}`;
  const rawQuery: string | null = uri.getRawQuery();
  const rawFragment: string | null = uri.getRawFragment();
  const params: Array<[string, string]> =
    rawQuery === null || rawQuery === ""
      ? []
      : rawQuery
          .split("&")
          .filter((pair) => pair !== "")
          .map((pair) => {
            const i = pair.indexOf("=");
            return i === -1 ? [decode(pair), ""] : [decode(pair.substring(0, i)), decode(pair.substring(i + 1))];
          });
  return {
    href,
    origin: hostname === "" ? "null" : `${scheme}://${host}`,
    protocol: `${scheme}:`,
    host,
    hostname,
    port,
    pathname: uri.getRawPath() ?? "",
    search: rawQuery === null || rawQuery === "" ? "" : `?${rawQuery}`,
    hash: rawFragment === null || rawFragment === "" ? "" : `#${rawFragment}`,
    searchParams: {
      get: (name: string) => params.find(([key]) => key === name)?.[1] ?? null,
      getAll: (name: string) => params.filter(([key]) => key === name).map(([, value]) => value),
      has: (name: string) => params.some(([key]) => key === name)
    },
    toString: () => href
  };
};
