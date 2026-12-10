import {
  AllowListFilter,
  CheckBuilder,
  Condition,
  DenyListFilter,
  Duration,
  Expression,
  ProtocolBuilder,
  Session,
  SessionTo,
  SessionTransform,
  asJava,
  toJvmDuration,
  underlyingSessionTo,
  underlyingSessionTransform,
  wrapCondition
} from "@gatling.io/core";

import { Credentials, toJvmCredentials } from "./credentials";
import { Proxy } from "./proxy";
import { Response } from "./response";

import JvmHttpProtocolBuilder = io.gatling.javaapi.http.HttpProtocolBuilder;

/**
 * DSL for building HTTP protocol configurations
 *
 * <p>Immutable, so all methods returns a new occurrence and leave the original unmodified.
 */
export interface HttpProtocolBuilder extends ProtocolBuilder {
  /**
   * Define the baseUrl that will be used as a prefix for all relative urls
   *
   * @param url - the base url
   * @returns a new HttpProtocolBuilder instance
   */
  baseUrl(url: string): HttpProtocolBuilder;

  /**
   * Define multiple baseUrls that will be used as a prefix for all relative urls. Assigned once per
   * virtual user based on a round-robin strategy.
   *
   * @param urls - the base urls
   * @returns a new HttpProtocolBuilder instance
   */
  baseUrls(...urls: string[]): HttpProtocolBuilder;

  /**
   * Define the warmup url. Used to perform a blank HTTP request to load the classes in the
   * ClassLoader so the first load test request won't have to pay for this penalty. Hit
   * "https://gatling.io" by default.
   *
   * @param url - the warmup url
   * @returns a new HttpProtocolBuilder instance
   */
  warmUp(url: string): HttpProtocolBuilder;

  /**
   * Disable the warmup
   *
   * @returns a new HttpProtocolBuilder instance
   */
  disableWarmUp(): HttpProtocolBuilder;

  // Engine part

  /**
   * Share a global connection pool and a global {@link javax.net.ssl.SSLContext} amongst virtual
   * users instead of each having its own. Makes sense if you don't want to generate mob browser
   * traffic but server to server traffic.
   *
   * @returns a new HttpProtocolBuilder instance
   */
  shareConnections(): HttpProtocolBuilder;

  /**
   * Define the local address to bind from
   *
   * @param address - the local address
   * @returns a new HttpProtocolBuilder instance
   */
  localAddress(address: string): HttpProtocolBuilder;

  /**
   * Define multiple local addresses to bind from. Assigned once per virtual user based on a
   * round-robin strategy.
   *
   * @param addresses - the local addresses
   * @returns a new HttpProtocolBuilder instance
   */
  localAddresses(...addresses: string[]): HttpProtocolBuilder;

  /**
   * Bind from all detected local addresses. Assigned once per virtual user based on a round-robin
   * strategy.
   *
   * @returns a new HttpProtocolBuilder instance
   */
  useAllLocalAddresses(): HttpProtocolBuilder;

  /**
   * Bind from all detected local addresses matching at least one of the configured patterns.
   * Assigned once per virtual user based on a round-robin strategy.
   *
   * @param patterns - some <a
   *     href="https://docs.oracle.com/javase/8/docs/api/java/util/regex/Pattern.html">Java Regular
   *     Expression</a> patterns
   * @returns a new HttpProtocolBuilder instance
   */
  useAllLocalAddressesMatching(...patterns: string[]): HttpProtocolBuilder;

  /**
   * Define an HTTP/1.1 connections per host limit for fetching concurrent resources
   *
   * @param max - the limit
   * @returns a new HttpProtocolBuilder instance
   */
  maxConnectionsPerHost(max: number): HttpProtocolBuilder;

  // TODO
  //perUserKeyManagerFactory(arg0: Func<long | null, any /*javax.net.ssl.KeyManagerFactory*/>): HttpProtocolBuilder;

  /**
   * Assign a KeyManagerFactory per virtual user, out of a single PKCS#12 keyStore that
   * contains one key entry per virtual user. Entries are assigned in the keyStore aliases' natural
   * order, the virtual user with the userId 1 getting the first one.
   *
   * When running on Gatling Enterprise with multiple load generators, the aliases are sharded so
   * that each load generator gets its own disjoint slice, hence a given key entry is never used by
   * 2 different load generators.
   *
   * The run is stopped once all the key entries have been assigned, so 2 virtual users never
   * share the same one. The keyStore must hence contain at least as many key entries as the number
   * of virtual users of the run.
   *
   * @param keyStorePath - the location of the PKCS#12 keyStore, either in the project resources or
   * as an absolute path on the filesystem
   * @param keyStorePassword - the keyStore password, also used to recover the key entries; omit if
   * the keyStore is not password protected
   * @returns a new HttpProtocolBuilder instance
   */
  perUserKeyManagerFactory(keyStorePath: string, keyStorePassword?: string): HttpProtocolBuilder;

  // Request part

  /**
   * Disable the automatic Referer header generation, based on previous requests.
   *
   * @returns a new HttpProtocolBuilder instance
   */
  disableAutoReferer(): HttpProtocolBuilder;

  /**
   * Disable the automatic Origin header generation, based the request url.
   *
   * @returns a new HttpProtocolBuilder instance
   */
  disableAutoOrigin(): HttpProtocolBuilder;

  /**
   * Disable HTTP caching.
   *
   * @returns a new HttpProtocolBuilder instance
   */
  disableCaching(): HttpProtocolBuilder;

  /**
   * Set a header that's common to all HTTP requests
   *
   * @param name - the static header name
   * @param value - the header value, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  header(name: string, value: string): HttpProtocolBuilder;

  /**
   * Set a header that's common to all HTTP requests
   *
   * @param name - the static header name
   * @param value - the header value, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  header(name: string, value: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set multiple headers that's common to all HTTP requests
   *
   * @param headers - the headers, names are static but values are expressed as a Gatling Expression
   *     Language String
   * @returns a new HttpProtocolBuilder instance
   */
  headers(headers: Record<string, string>): HttpProtocolBuilder;

  /**
   * Set the accept header
   *
   * @param value - the header value, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  acceptHeader(value: string): HttpProtocolBuilder;

  /**
   * Set the accept header
   *
   * @param value - the header value, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  acceptHeader(value: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set the accept-charset header
   *
   * @param value - the header value, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  acceptCharsetHeader(value: string): HttpProtocolBuilder;

  /**
   * Set the accept-charset header
   *
   * @param value - the header value, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  acceptCharsetHeader(value: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set the accept-encoding header
   *
   * @param value - the header value, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  acceptEncodingHeader(value: string): HttpProtocolBuilder;

  /**
   * Set the accept-encoding header
   *
   * @param value - the header value, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  acceptEncodingHeader(value: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set the accept-language header
   *
   * @param value - the header value, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  acceptLanguageHeader(value: string): HttpProtocolBuilder;

  /**
   * Set the accept-language header
   *
   * @param value - the header value, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  acceptLanguageHeader(value: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set the authorization header
   *
   * @param value - the header value, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  authorizationHeader(value: string): HttpProtocolBuilder;

  /**
   * Set the authorization header
   *
   * @param value - the header value, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  authorizationHeader(value: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set the connection header
   *
   * @param value - the header value, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  connectionHeader(value: string): HttpProtocolBuilder;

  /**
   * Set the connection header
   *
   * @param value - the header value, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  connectionHeader(value: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set the content-type header
   *
   * @param value - the header value, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  contentTypeHeader(value: string): HttpProtocolBuilder;

  /**
   * Set the content-type header
   *
   * @param value - the header value, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  contentTypeHeader(value: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set the do-not-track header
   *
   * @param value - the header value, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  doNotTrackHeader(value: string): HttpProtocolBuilder;

  /**
   * Set the do-not-track header
   *
   * @param value - the header value, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  doNotTrackHeader(value: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set the origin header
   *
   * @param value - the header value, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  originHeader(value: string): HttpProtocolBuilder;

  /**
   * Set the origin header
   *
   * @param value - the header value, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  originHeader(value: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set the user-agent header
   *
   * @param value - the header value, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  userAgentHeader(value: string): HttpProtocolBuilder;

  /**
   * Set the user-agent header
   *
   * @param value - the header value, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  userAgentHeader(value: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set the upgrade-insecure-requests header
   *
   * @param value - the header value, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  upgradeInsecureRequestsHeader(value: string): HttpProtocolBuilder;

  /**
   * Set the upgrade-insecure-requests header
   *
   * @param value - the header value, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  upgradeInsecureRequestsHeader(value: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set the authorization header for Basic Auth
   *
   * @param username - the username, expressed as a Gatling Expression Language String
   * @param password - the password, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  basicAuth(username: string, password: string): HttpProtocolBuilder;

  /**
   * Set the authorization header for Basic Auth
   *
   * @param username - the username, expressed as a Gatling Expression Language String
   * @param password - the password, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  basicAuth(username: string, password: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set the authorization header for Basic Auth
   *
   * @param username - the username, expressed as a function
   * @param password - the password, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  basicAuth(username: (session: Session) => string, password: string): HttpProtocolBuilder;

  /**
   * Set the authorization header for Basic Auth
   *
   * @param username - the username, expressed as a function
   * @param password - the password, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  basicAuth(username: (session: Session) => string, password: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set the authorization header for Digest Auth
   *
   * @param username - the username, expressed as a Gatling Expression Language String
   * @param password - the password, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  digestAuth(username: string, password: string): HttpProtocolBuilder;

  /**
   * Set the authorization header for Digest Auth
   *
   * @param username - the username, expressed as a Gatling Expression Language String
   * @param password - the password, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  digestAuth(username: string, password: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Set the authorization header for Digest Auth
   *
   * @param username - the username, expressed as a function
   * @param password - the password, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  digestAuth(username: (session: Session) => string, password: string): HttpProtocolBuilder;

  /**
   * Set the authorization header for Digest Auth
   *
   * @param username - the username, expressed as a function
   * @param password - the password, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  digestAuth(username: (session: Session) => string, password: (session: Session) => string): HttpProtocolBuilder;

  /**
   * Instruct the reporting engine to not report resources
   *
   * @returns a new HttpProtocolBuilder instance
   */
  silentResources(): HttpProtocolBuilder;

  /**
   * Instruct the reporting engine to not report requests whose uri matches the configured <a
   * href="https://docs.oracle.com/javase/8/docs/api/java/util/regex/Pattern.html">Java Regular
   * Expression</a> pattern
   *
   * @param pattern - the regex pattern
   * @returns a new HttpProtocolBuilder instance
   */
  silentUri(pattern: string): HttpProtocolBuilder;

  /**
   * Disable the automatic url encoding that tries to detect unescaped reserved chars
   *
   * @returns a new HttpProtocolBuilder instance
   */
  disableUrlEncoding(): HttpProtocolBuilder;

  /**
   * Provide a function to sign the requests before writing them on the wire
   *
   * @param calculator - the signing function
   * @returns a new HttpProtocolBuilder instance
   */
  //sign(calculator: (request: Request, session: Session) => Request): HttpProtocolBuilder;

  /**
   * Instruct sign the requests with an OAuth1 Authorization header before writing them on the wire
   *
   * @param consumerKey - the consumerKey, expressed as a Gatling Expression Language String
   * @param clientSharedSecret - the clientSharedSecret, expressed as a Gatling Expression Language
   *     String
   * @param token - the token, expressed as a Gatling Expression Language String
   * @param tokenSecret - the tokenSecret, expressed as a Gatling Expression Language String
   * @returns a new HttpProtocolBuilder instance
   */
  signWithOAuth1(
    consumerKey: string,
    clientSharedSecret: string,
    token: string,
    tokenSecret: string
  ): HttpProtocolBuilder;

  /**
   * Instruct sign the requests with OAuth1 before writing them on the wire
   *
   * @param consumerKey - the consumerKey, expressed as a Gatling Expression Language String
   * @param clientSharedSecret - the clientSharedSecret, expressed as a Gatling Expression Language
   *     String
   * @param token - the token, expressed as a Gatling Expression Language String
   * @param tokenSecret - the tokenSecret, expressed as a Gatling Expression Language String
   * @param useAuthorizationHeader - if true, sign with an Authorization header, otherwise sign forms
   *     with extra parameters and other requests with extra query params
   * @returns a new HttpProtocolBuilder instance
   */
  signWithOAuth1(
    consumerKey: string,
    clientSharedSecret: string,
    token: string,
    tokenSecret: string,
    useAuthorizationHeader: boolean
  ): HttpProtocolBuilder;

  /**
   * Instruct sign the requests with an OAuth1 Authorization before writing them on the wire
   *
   * @param consumerKey - the consumerKey, expressed as a function
   * @param clientSharedSecret - the clientSharedSecret, expressed as a function
   * @param token - the token, expressed as a function
   * @param tokenSecret - the tokenSecret, expressed as a function
   * @returns a new HttpProtocolBuilder instance
   */
  signWithOAuth1(
    consumerKey: (session: Session) => string,
    clientSharedSecret: (session: Session) => string,
    token: (session: Session) => string,
    tokenSecret: (session: Session) => string
  ): HttpProtocolBuilder;

  /**
   * Instruct sign the requests with OAuth1 before writing them on the wire
   *
   * @param consumerKey - the consumerKey, expressed as a function
   * @param clientSharedSecret - the clientSharedSecret, expressed as a function
   * @param token - the token, expressed as a function
   * @param tokenSecret - the tokenSecret, expressed as a function
   * @param useAuthorizationHeader - if true, sign with an Authorization header, otherwise sign forms
   *     with extra parameters and other requests with extra query params
   * @returns a new HttpProtocolBuilder instance
   */
  signWithOAuth1(
    consumerKey: (session: Session) => string,
    clientSharedSecret: (session: Session) => string,
    token: (session: Session) => string,
    tokenSecret: (session: Session) => string,
    useAuthorizationHeader: boolean
  ): HttpProtocolBuilder;

  /**
   * Enable HTTP/2
   *
   * @returns a new HttpProtocolBuilder instance
   */
  enableHttp2(): HttpProtocolBuilder;

  /**
   * Define the remote hosts that are known to support or not support HTTP/2
   *
   * @param remotes - the known remote hosts
   * @returns a new HttpProtocolBuilder instance
   */
  http2PriorKnowledge(remotes: Record<string, boolean>): HttpProtocolBuilder;

  /**
   * Define the HTTP/2 flow-control window of each stream, i.e. how many bytes the server can send
   * on a stream before waiting for the client to acknowledge them. Defaults to 6MB, like Chrome.
   *
   * @param bytes - the window size in bytes, must be positive
   * @returns a new HttpProtocolBuilder instance
   */
  http2StreamWindowSize(bytes: number): HttpProtocolBuilder;

  /**
   * Define the HTTP/2 flow-control window of each connection, shared by all its streams. Defaults
   * to 15MB, like Chrome.
   *
   * @param bytes - the window size in bytes, can't be lower than the protocol's initial 65,535
   * @returns a new HttpProtocolBuilder instance
   */
  http2ConnectionWindowSize(bytes: number): HttpProtocolBuilder;

  /**
   * Enable CORS, like a browser running fetch or XMLHttpRequest calls: requests carrying a
   * cross-origin Origin header (see {@link HttpProtocolBuilder.originHeader}) get a CORS preflight
   * when needed, their responses are checked and their credentials follow the credentials mode.
   *
   * @returns a new HttpProtocolBuilder instance
   */
  enableCors(): HttpProtocolBuilder;

  /**
   * Define the credentials mode of the requests, `"same-origin"` by default. Only applies when
   * CORS is enabled.
   *
   * @param credentials - the credentials mode
   * @returns a new HttpProtocolBuilder instance
   */
  credentials(credentials: Credentials): HttpProtocolBuilder;

  // Response part

  /**
   * Disable automatically following redirects
   *
   * @returns a new HttpProtocolBuilder instance
   */
  disableFollowRedirect(): HttpProtocolBuilder;

  /**
   * Define the maximum number of redirects in a redirect chain
   *
   * @param max - the limit
   * @returns a new HttpProtocolBuilder instance
   */
  maxRedirects(max: number): HttpProtocolBuilder;

  /**
   * Apply 302 strictly and not switch to GET and re-send the request body
   *
   * @returns a new HttpProtocolBuilder instance
   */
  strict302Handling(): HttpProtocolBuilder;

  // TODO
  //redirectNamingStrategy(
  //  arg0: any /*io.gatling.javaapi.http.HttpProtocolBuilder$RedirectNamingStrategy*/
  //): HttpProtocolBuilder;

  /**
   * Define a transformation function to be applied on the {@link Response}s before checks are
   * applied. Typically used for decoding responses, eg with <a
   * href="https://developers.google.com/protocol-buffers">Protobuf</a>.
   *
   * @param f - the strategy
   * @returns a new HttpProtocolBuilder instance
   */
  //transformResponse(f: (response: Response, session: Session) => Response): HttpProtocolBuilder;

  /**
   * Apply some checks
   *
   * @param checks - the checks
   * @returns a new HttpRequestActionBuilder instance
   */
  check(...checks: CheckBuilder[]): HttpProtocolBuilder;

  // TODO
  //checkIf(
  //  arg0: BiFunction<any /*io.gatling.http.response.Response*/, io.gatling.javaapi.core.Session, boolean | null>
  //): any /*io.gatling.javaapi.http.HttpProtocolBuilder$TypedCondition*/;

  /**
   * Define some common checks to be applied on all the requests when a condition holds true.
   *
   * @param condition - a condition, expressed as a Gatling Expression Language String
   * @returns the next DSL step
   */
  checkIf(condition: string): Condition<HttpProtocolBuilder>;

  /**
   * Define some common checks to be applied on all the requests when a condition holds true.
   *
   * @param condition - a condition, expressed as a function
   * @returns the next DSL step
   */
  checkIf(condition: (session: Session) => boolean): Condition<HttpProtocolBuilder>;

  /**
   * Define a common function to be applied on all the requests, on the Session resulting from the
   * checks, after they've been applied. Throw an Exception to make the request fail with its
   * message.
   *
   * @param postCheck - the function
   * @returns a new HttpProtocolBuilder instance
   */
  postCheck(postCheck: SessionTransform): HttpProtocolBuilder;

  /**
   * Automatically infer resources from HTML payloads
   *
   * @returns a new HttpProtocolBuilder instance
   */
  inferHtmlResources(): HttpProtocolBuilder;

  /**
   * Automatically infer resources from HTML payloads
   *
   * @param allow - the allow list to filter the resources
   * @returns a new HttpProtocolBuilder instance
   */
  inferHtmlResources(allow: AllowListFilter): HttpProtocolBuilder;

  /**
   * Automatically infer resources from HTML payloads
   *
   * @param allow - the allow list to filter the resources
   * @param deny - the deny list to filter out the resources
   * @returns a new HttpProtocolBuilder instance
   */
  inferHtmlResources(allow: AllowListFilter, deny: DenyListFilter): HttpProtocolBuilder;

  /**
   * Automatically infer resources from HTML payloads
   *
   * @param deny - the deny list to filter out the resources
   * @returns a new HttpProtocolBuilder instance
   */
  inferHtmlResources(deny: DenyListFilter): HttpProtocolBuilder;

  /**
   * Name the inferred resources' requests based on the tail of the url
   *
   * @returns a new HttpProtocolBuilder instance
   */
  nameInferredHtmlResourcesAfterUrlTail(): HttpProtocolBuilder;

  /**
   * Name the inferred resources' requests based on the absolute url
   *
   * @returns a new HttpProtocolBuilder instance
   */
  nameInferredHtmlResourcesAfterAbsoluteUrl(): HttpProtocolBuilder;

  /**
   * Name the inferred resources' requests based on the relative url
   *
   * @returns a new HttpProtocolBuilder instance
   */
  nameInferredHtmlResourcesAfterRelativeUrl(): HttpProtocolBuilder;

  /**
   * Name the inferred resources' requests based on the path
   *
   * @returns a new HttpProtocolBuilder instance
   */
  nameInferredHtmlResourcesAfterPath(): HttpProtocolBuilder;

  /**
   * Name the inferred resources' requests based on the last element of the path
   *
   * @returns a new HttpProtocolBuilder instance
   */
  nameInferredHtmlResourcesAfterLastPathElement(): HttpProtocolBuilder;

  // TODO
  //nameInferredHtmlResources(arg0: Func<any /*io.gatling.http.client.uri.Uri*/, string>): HttpProtocolBuilder;

  // WebSockets part

  /**
   * Define a baseUrl that will be used as a prefix for all relative WebSocket urls.
   *
   * @param url - the base url
   * @returns a new HttpProtocolBuilder instance
   */
  wsBaseUrl(url: string): HttpProtocolBuilder;

  /**
   * Define multiple baseUrls that will be used as a prefix for all relative WebSocket urls.
   * Assigned once per virtual user based on a round-robin strategy.
   *
   * @param urls - the base urls
   * @returns a new HttpProtocolBuilder instance
   */
  wsBaseUrls(...urls: string[]): HttpProtocolBuilder;

  /**
   * Automatically reconnect disconnected WebSockets
   *
   * @returns a new HttpProtocolBuilder instance
   */
  wsReconnect(): HttpProtocolBuilder;

  /**
   * Define a maximum number of times a WebSocket can be automatically reconnected
   *
   * @param max - the limit
   * @returns a new HttpProtocolBuilder instance
   */
  wsMaxReconnects(max: number): HttpProtocolBuilder;

  /**
   * Automatically reply to a TEXT frame with another TEXT frame.
   *
   * @param f - the function
   * @returns a new HttpProtocolBuilder instance
   */
  wsAutoReplyTextFrame(f: (frame: string) => string | null): HttpProtocolBuilder;

  /**
   * Automatically reply to a SocketIo4 ping TEXT frame with the corresponding pong TEXT frame.
   *
   * @returns a new HttpProtocolBuilder instance
   */
  wsAutoReplySocketIo4(): HttpProtocolBuilder;

  /**
   * Set the max size of the buffer for unmatched/unchecked inbound WebSocket messages. 0 by
   * default, meaning such messages are not buffered.
   *
   * @param max - the max size
   * @returns a new HttpProtocolBuilder instance
   */
  wsUnmatchedInboundMessageBufferSize(max: number): HttpProtocolBuilder;

  /**
   * Enable buffering the inbound WebSocket messages that no check matched, so that a later setCheck
   * can match a message that has already arrived. Messages are discarded when the buffer is full
   * (oldest first) or when they're older than maxAge. Disabled by default, meaning a setCheck only
   * matches messages received after it's set.
   *
   * @param maxSize - the max number of buffered messages
   * @param maxAge - the max age of buffered messages
   * @returns a new HttpProtocolBuilder instance
   */
  wsSetCheckBuffer(maxSize: number, maxAge: Duration): HttpProtocolBuilder;

  // SSE part

  /**
   * Set the max size of the buffer for unmatched/unchecked inbound SSE messages. 0 by default,
   * meaning such messages are not buffered.
   *
   * @param max - the max size
   * @returns a new HttpProtocolBuilder instance
   */
  sseUnmatchedInboundMessageBufferSize(max: number): HttpProtocolBuilder;

  /**
   * Enable buffering the inbound SSE messages that no check matched, so that a later setCheck can
   * match a message that has already arrived. Messages are discarded when the buffer is full
   * (oldest first) or when they're older than maxAge. Disabled by default, meaning a setCheck only
   * matches messages received after it's set.
   *
   * @param maxSize - the max number of buffered messages
   * @param maxAge - the max age of buffered messages
   * @returns a new HttpProtocolBuilder instance
   */
  sseSetCheckBuffer(maxSize: number, maxAge: Duration): HttpProtocolBuilder;

  // Proxy part

  /**
   * Define a Proxy to be used for all requests
   *
   * @param proxy - the proxy
   * @returns a new HttpProtocolBuilder instance
   */
  proxy(proxy: Proxy): HttpProtocolBuilder;

  /**
   * Ignore any configured proxy for some hosts
   *
   * @param hosts - the hosts that must be connected directly without the proxy
   * @returns a new HttpProtocolBuilder instance
   */
  noProxyFor(...hosts: string[]): HttpProtocolBuilder;

  /**
   * Enable Proxy Protocol for IPv4
   *
   * @param address - a fake local address in IPv4 format
   * @returns a new HttpProtocolBuilder instance
   */
  proxyProtocolSourceIpV4Address(address: string): HttpProtocolBuilder;

  /**
   * Enable Proxy Protocol for IPv4
   *
   * @param address - a fake local address in IPv4 format
   * @returns a new HttpProtocolBuilder instance
   */
  proxyProtocolSourceIpV4Address(address: SessionTo<string>): HttpProtocolBuilder;

  /**
   * Enable Proxy Protocol for IPv6
   *
   * @param address - a fake local address in IPv6 format
   * @returns a new HttpProtocolBuilder instance
   */
  proxyProtocolSourceIpV6Address(address: string): HttpProtocolBuilder;

  /**
   * Enable Proxy Protocol for IPv6
   *
   * @param address - a fake local address in IPv6 format
   * @returns a new HttpProtocolBuilder instance
   */
  proxyProtocolSourceIpV6Address(address: SessionTo<string>): HttpProtocolBuilder;

  // DNS part

  /**
   * Enable Gatling non-blocking DNS resolution instead of using Java's blocking implementation
   *
   * @param dnsServers - the DNS servers
   * @returns a new HttpProtocolBuilder instance
   */
  asyncNameResolution(...dnsServers: string[]): HttpProtocolBuilder;

  /**
   * Define some aliases to bypass DNS name resolution
   *
   * @param aliases - the aliases
   * @returns a new HttpProtocolBuilder instance
   */
  hostNameAliases(aliases: Record<string, string[]>): HttpProtocolBuilder;

  /**
   * Force each virtual user to have its own DNS cache and perform its own DNS resolutions instead
   * of using a global shared resolver
   *
   * @returns a new HttpProtocolBuilder instance
   */
  perUserNameResolution(): HttpProtocolBuilder;
}

export const wrapHttpProtocolBuilder = (_underlying: JvmHttpProtocolBuilder): HttpProtocolBuilder => ({
  _underlying,

  baseUrl: (url: string): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.baseUrl(url)),
  baseUrls: (...urls: string[]): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.baseUrls(...urls)),
  warmUp: (url: string): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.warmUp(url)),
  disableWarmUp: (): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.disableWarmUp()),

  // Engine part

  shareConnections: (): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.shareConnections()),
  localAddress: (address: string): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.localAddress(address)),
  localAddresses: (...addresses: string[]): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.localAddresses(...addresses)),
  useAllLocalAddresses: (): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.useAllLocalAddresses()),
  useAllLocalAddressesMatching: (...patterns: string[]): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.useAllLocalAddressesMatching(...patterns)),
  maxConnectionsPerHost: (max: int): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.maxConnectionsPerHost(max)),
  perUserKeyManagerFactory: (keyStorePath, keyStorePassword): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      keyStorePassword === undefined
        ? _underlying.perUserKeyManagerFactory(keyStorePath)
        : _underlying.perUserKeyManagerFactory(keyStorePath, keyStorePassword)
    ),

  // Request part

  disableAutoOrigin: (): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.disableAutoOrigin()),
  disableAutoReferer: (): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.disableAutoReferer()),
  disableCaching: (): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.disableCaching()),
  header: (name: string, value: Expression<string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      typeof value === "function"
        ? _underlying.header(name, underlyingSessionTo(value))
        : _underlying.header(name, value)
    ),
  headers: (headers: Record<string, string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.headers(asJava(headers) as any)),
  acceptHeader: (value: Expression<string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      typeof value === "function"
        ? _underlying.acceptHeader(underlyingSessionTo(value))
        : _underlying.acceptHeader(value)
    ),
  acceptCharsetHeader: (value: Expression<string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      typeof value === "function"
        ? _underlying.acceptCharsetHeader(underlyingSessionTo(value))
        : _underlying.acceptCharsetHeader(value)
    ),
  acceptEncodingHeader: (value: Expression<string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      typeof value === "function"
        ? _underlying.acceptEncodingHeader(underlyingSessionTo(value))
        : _underlying.acceptEncodingHeader(value)
    ),
  acceptLanguageHeader: (value: Expression<string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      typeof value === "function"
        ? _underlying.acceptLanguageHeader(underlyingSessionTo(value))
        : _underlying.acceptLanguageHeader(value)
    ),
  authorizationHeader: (value: Expression<string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      typeof value === "function"
        ? _underlying.authorizationHeader(underlyingSessionTo(value))
        : _underlying.authorizationHeader(value)
    ),
  connectionHeader: (value: Expression<string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      typeof value === "function"
        ? _underlying.connectionHeader(underlyingSessionTo(value))
        : _underlying.connectionHeader(value)
    ),
  contentTypeHeader: (value: Expression<string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      typeof value === "function"
        ? _underlying.contentTypeHeader(underlyingSessionTo(value))
        : _underlying.contentTypeHeader(value)
    ),
  doNotTrackHeader: (value: Expression<string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      typeof value === "function"
        ? _underlying.doNotTrackHeader(underlyingSessionTo(value))
        : _underlying.doNotTrackHeader(value)
    ),
  originHeader: (value: Expression<string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      typeof value === "function"
        ? _underlying.originHeader(underlyingSessionTo(value))
        : _underlying.originHeader(value)
    ),
  userAgentHeader: (value: Expression<string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      typeof value === "function"
        ? _underlying.userAgentHeader(underlyingSessionTo(value))
        : _underlying.userAgentHeader(value)
    ),
  upgradeInsecureRequestsHeader: (value: Expression<string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      typeof value === "function"
        ? _underlying.upgradeInsecureRequestsHeader(underlyingSessionTo(value))
        : _underlying.upgradeInsecureRequestsHeader(value)
    ),
  basicAuth: (username: Expression<string>, password: Expression<string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      typeof username === "function"
        ? typeof password === "function"
          ? _underlying.basicAuth(underlyingSessionTo(username), underlyingSessionTo(password))
          : _underlying.basicAuth(underlyingSessionTo(username), password)
        : typeof password === "function"
          ? _underlying.basicAuth(username, underlyingSessionTo(password))
          : _underlying.basicAuth(username, password)
    ),
  digestAuth: (username: Expression<string>, password: Expression<string>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      typeof username === "function"
        ? typeof password === "function"
          ? _underlying.digestAuth(underlyingSessionTo(username), underlyingSessionTo(password))
          : _underlying.digestAuth(underlyingSessionTo(username), password)
        : typeof password === "function"
          ? _underlying.digestAuth(username, underlyingSessionTo(password))
          : _underlying.digestAuth(username, password)
    ),
  silentResources: (): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.silentResources()),
  silentUri: (pattern: string): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.silentUri(pattern)),
  disableUrlEncoding: (): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.disableUrlEncoding()),
  //sign: (calculator: (request: Request, session: Session) => Request): HttpProtocolBuilder =>
  //  wrapHttpProtocolBuilder(_underlying.sign(wrapBiCallback(underlyingRequestTransform(calculator)))),
  signWithOAuth1: (
    consumerKey: Expression<string>,
    clientSharedSecret: Expression<string>,
    token: Expression<string>,
    tokenSecret: Expression<string>,
    useAuthorizationHeader?: boolean
  ): HttpProtocolBuilder => {
    if (
      typeof consumerKey === "function" &&
      typeof clientSharedSecret === "function" &&
      typeof token === "function" &&
      typeof tokenSecret === "function"
    ) {
      return wrapHttpProtocolBuilder(
        typeof useAuthorizationHeader !== "undefined"
          ? _underlying.signWithOAuth1(
              underlyingSessionTo(consumerKey),
              underlyingSessionTo(clientSharedSecret),
              underlyingSessionTo(token),
              underlyingSessionTo(tokenSecret),
              useAuthorizationHeader
            )
          : _underlying.signWithOAuth1(
              underlyingSessionTo(consumerKey),
              underlyingSessionTo(clientSharedSecret),
              underlyingSessionTo(token),
              underlyingSessionTo(tokenSecret)
            )
      );
    } else if (
      typeof consumerKey === "string" &&
      typeof clientSharedSecret === "string" &&
      typeof token === "string" &&
      typeof tokenSecret === "string"
    ) {
      return wrapHttpProtocolBuilder(
        typeof useAuthorizationHeader !== "undefined"
          ? _underlying.signWithOAuth1(consumerKey, clientSharedSecret, token, tokenSecret, useAuthorizationHeader)
          : _underlying.signWithOAuth1(consumerKey, clientSharedSecret, token, tokenSecret)
      );
    }
    throw Error(
      `signWithOAuth1() called with invalid argument types ${typeof consumerKey}, ${typeof clientSharedSecret}, ${typeof token}, ${typeof tokenSecret}: they must be either all strings or all functions`
    );
  },
  enableHttp2: (): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.enableHttp2()),
  http2PriorKnowledge: (remotes: Record<string, boolean>): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.http2PriorKnowledge(remotes)),
  http2StreamWindowSize: (bytes: number): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.http2StreamWindowSize(bytes)),
  http2ConnectionWindowSize: (bytes: number): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.http2ConnectionWindowSize(bytes)),

  // Response part

  enableCors: (): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.enableCors()),
  credentials: (credentials: Credentials): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.credentials(toJvmCredentials(credentials))),

  disableFollowRedirect: (): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.disableFollowRedirect()),
  maxRedirects: (max: number): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.maxRedirects(max)),
  strict302Handling: (): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.strict302Handling()),

  //transformResponse: (f: (response: Response, session: Session) => Response): HttpProtocolBuilder =>
  //  wrapHttpProtocolBuilder(_underlying.transformResponse(wrapBiCallback(underlyingResponseTransform(f)))),

  check: (...checks: CheckBuilder[]): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.check(checks.map((c: CheckBuilder) => c._underlying))),
  checkIf: (condition: string | SessionTo<boolean>): Condition<HttpProtocolBuilder> =>
    wrapCondition(
      typeof condition === "string"
        ? _underlying.checkIf(condition)
        : _underlying.checkIf(underlyingSessionTo(condition)),
      wrapHttpProtocolBuilder
    ),

  postCheck: (postCheck) => wrapHttpProtocolBuilder(_underlying.postCheck(underlyingSessionTransform(postCheck))),

  inferHtmlResources: (arg0?: AllowListFilter | DenyListFilter, arg1?: DenyListFilter): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(
      arg0 !== undefined
        ? arg1 !== undefined
          ? _underlying.inferHtmlResources(arg0._underlying, arg1._underlying)
          : _underlying.inferHtmlResources(arg0._underlying)
        : _underlying.inferHtmlResources()
    ),

  nameInferredHtmlResourcesAfterUrlTail: (): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.nameInferredHtmlResourcesAfterUrlTail()),
  nameInferredHtmlResourcesAfterAbsoluteUrl: (): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.nameInferredHtmlResourcesAfterAbsoluteUrl()),
  nameInferredHtmlResourcesAfterRelativeUrl: (): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.nameInferredHtmlResourcesAfterRelativeUrl()),
  nameInferredHtmlResourcesAfterPath: (): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.nameInferredHtmlResourcesAfterPath()),
  nameInferredHtmlResourcesAfterLastPathElement: (): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.nameInferredHtmlResourcesAfterLastPathElement()),

  // WebSockets part

  wsBaseUrl: (url) => wrapHttpProtocolBuilder(_underlying.wsBaseUrl(url)),
  wsBaseUrls: (...urls) => wrapHttpProtocolBuilder(_underlying.wsBaseUrls(urls)),
  wsReconnect: () => wrapHttpProtocolBuilder(_underlying.wsReconnect()),
  wsMaxReconnects: (max) => wrapHttpProtocolBuilder(_underlying.wsMaxReconnects(max)),
  wsAutoReplyTextFrame: (f) => wrapHttpProtocolBuilder(_underlying.wsAutoReplyTextFrame(f as Func<string, string>)),
  wsAutoReplySocketIo4: () => wrapHttpProtocolBuilder(_underlying.wsAutoReplySocketIo4()),
  wsUnmatchedInboundMessageBufferSize: (max) =>
    wrapHttpProtocolBuilder(_underlying.wsUnmatchedInboundMessageBufferSize(max)),
  wsSetCheckBuffer: (maxSize: number, maxAge: Duration): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.wsSetCheckBuffer(maxSize, toJvmDuration(maxAge))),

  // SSE Part

  sseUnmatchedInboundMessageBufferSize: (max: number): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.sseUnmatchedInboundMessageBufferSize(max)),
  sseSetCheckBuffer: (maxSize: number, maxAge: Duration): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.sseSetCheckBuffer(maxSize, toJvmDuration(maxAge))),

  // Proxy part

  proxy: (proxy: Proxy): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.proxy(proxy._underlying)),
  noProxyFor: (...hosts: string[]): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.noProxyFor(...hosts)),
  proxyProtocolSourceIpV4Address: (address: Expression<string>) =>
    wrapHttpProtocolBuilder(
      typeof address === "string"
        ? _underlying.proxyProtocolSourceIpV4Address(address)
        : _underlying.proxyProtocolSourceIpV4Address(underlyingSessionTo(address))
    ),
  proxyProtocolSourceIpV6Address: (address: Expression<string>) =>
    wrapHttpProtocolBuilder(
      typeof address === "string"
        ? _underlying.proxyProtocolSourceIpV6Address(address)
        : _underlying.proxyProtocolSourceIpV6Address(underlyingSessionTo(address))
    ),

  // DNS part

  asyncNameResolution: (...dnsServers: string[]): HttpProtocolBuilder =>
    wrapHttpProtocolBuilder(_underlying.asyncNameResolution(...dnsServers)),
  hostNameAliases: (aliases) => wrapHttpProtocolBuilder(_underlying.hostNameAliases(aliases)),
  perUserNameResolution: (): HttpProtocolBuilder => wrapHttpProtocolBuilder(_underlying.perUserNameResolution())
});
