import { Credentials as JvmCredentialsStatic } from "@gatling.io/jvm-types";

import JvmCredentials = io.gatling.javaapi.http.Credentials;

/**
 * The credentials mode of fetch requests: whether cookies and HTTP authentication are sent with a
 * request, and whether the cookies of its response are stored. Only applies when CORS is enabled on
 * the protocol.
 *
 * - `"omit"`: never send nor store credentials, like `fetch(url, {credentials: 'omit'})`
 * - `"same-origin"`: only send and store credentials for same-origin requests, the fetch default
 * - `"include"`: always send and store credentials, like `fetch(url, {credentials: 'include'})` or
 *   `XMLHttpRequest.withCredentials = true`
 */
export type Credentials = "omit" | "same-origin" | "include";

export const toJvmCredentials = (credentials: Credentials): JvmCredentials => {
  switch (credentials) {
    case "omit":
      return JvmCredentialsStatic.OMIT;
    case "same-origin":
      return JvmCredentialsStatic.SAME_ORIGIN;
    case "include":
      return JvmCredentialsStatic.INCLUDE;
    default:
      throw Error(`credentials() called with invalid argument ${credentials}`);
  }
};
