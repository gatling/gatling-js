/*
 * Project: java2typescript - https://github.com/bsorrentino/java2typescript
 *
 * Author: bsorrentino
 *
 * TYPESCRIPT DEFINITIONS
 *
 */

type int = number;
type long = number;
type float = number;
type double = number;
type byte = number;
type short = number;
type char = string;

type chararray = char[];
type bytearray = byte[];

declare namespace java.lang {
  interface Class<T> {}
  interface AutoCloseable {}
  interface Cloneable {}

  type Object = any;
}

declare namespace java.util {
  interface RandomAccess {}

  type List<E> = E[];

  type Map<K extends keyof any, V> = Record<K, V>;
}

declare namespace java.io {
  interface Closeable {}
  interface Serializable {}
}

//
// Nashorn compatibility
//

declare function print(...args: any[]): void;

declare function load(module: string): void;

declare namespace Java {
  export function type<T>(t: string): T;

  export function from<T>(list: java.util.List<T>): Array<T>;
}

//
// Generated declarations
//

declare namespace com.google.protobuf {
  class Descriptors$Descriptor /* extends Descriptors$GenericDescriptor*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    findEnumTypeByName(name: string): any; /*com.google.protobuf.Descriptors$EnumDescriptor*/
    findFieldByName(name: string): any; /*com.google.protobuf.Descriptors$FieldDescriptor*/
    findFieldByNumber(number: int): any; /*com.google.protobuf.Descriptors$FieldDescriptor*/
    findNestedTypeByName(name: string): Descriptors$Descriptor;
    getContainingType(): Descriptors$Descriptor;
    getEnumType(index: int): any; /*com.google.protobuf.Descriptors$EnumDescriptor*/
    getEnumTypeCount(): int;
    getEnumTypes(): java.util.List<any /*com.google.protobuf.Descriptors$EnumDescriptor*/>;
    getExtension(index: int): any; /*com.google.protobuf.Descriptors$FieldDescriptor*/
    getExtensionCount(): int;
    getExtensions(): java.util.List<any /*com.google.protobuf.Descriptors$FieldDescriptor*/>;
    getField(index: int): any; /*com.google.protobuf.Descriptors$FieldDescriptor*/
    getFieldCount(): int;
    getFields(): java.util.List<any /*com.google.protobuf.Descriptors$FieldDescriptor*/>;
    getFile(): any; /*com.google.protobuf.Descriptors$FileDescriptor*/
    getFullName(): string;
    getIndex(): int;
    getName(): string;
    getNestedType(index: int): Descriptors$Descriptor;
    getNestedTypeCount(): int;
    getNestedTypes(): java.util.List<Descriptors$Descriptor>;
    getOneof(index: int): any; /*com.google.protobuf.Descriptors$OneofDescriptor*/
    getOneofCount(): int;
    getOneofs(): java.util.List<any /*com.google.protobuf.Descriptors$OneofDescriptor*/>;
    getOptions(): any; /*com.google.protobuf.DescriptorProtos$MessageOptions*/
    getRealOneof(index: int): any; /*com.google.protobuf.Descriptors$OneofDescriptor*/
    getRealOneofCount(): int;
    getRealOneofs(): java.util.List<any /*com.google.protobuf.Descriptors$OneofDescriptor*/>;
    isExtendable(): boolean;
    isExtensionNumber(number: int): boolean;
    isPlaceholder(): boolean;
    isReservedName(name: string): boolean;
    isReservedNumber(number: int): boolean;
    toProto(): any; /*com.google.protobuf.DescriptorProtos$DescriptorProto*/
    toString(): string;
  } // end Descriptors$Descriptor
} // end namespace com.google.protobuf
declare namespace com.google.protobuf {
  class DynamicMessage$Builder /* extends AbstractMessage$Builder<any>*/ {
    addRepeatedField(
      field: any /*com.google.protobuf.Descriptors$FieldDescriptor*/,
      value: any /*java.lang.Object*/
    ): DynamicMessage$Builder;
    build(): any; /*com.google.protobuf.DynamicMessage*/
    buildPartial(): any; /*com.google.protobuf.DynamicMessage*/
    clear(): DynamicMessage$Builder;
    clearField(field: any /*com.google.protobuf.Descriptors$FieldDescriptor*/): DynamicMessage$Builder;
    clearOneof(oneof: any /*com.google.protobuf.Descriptors$OneofDescriptor*/): DynamicMessage$Builder;
    clone(): DynamicMessage$Builder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    findInitializationErrors(): java.util.List<string>;
    getAllFields(): java.util.Map<any /*com.google.protobuf.Descriptors$FieldDescriptor*/, any /*java.lang.Object*/>;
    getDefaultInstanceForType(): any; /*com.google.protobuf.DynamicMessage*/
    getDescriptorForType(): Descriptors$Descriptor;
    getField(field: any /*com.google.protobuf.Descriptors$FieldDescriptor*/): any; /*java.lang.Object*/
    getFieldBuilder(
      field: any /*com.google.protobuf.Descriptors$FieldDescriptor*/
    ): any; /*com.google.protobuf.Message$Builder*/
    getInitializationErrorString(): string;
    getOneofFieldDescriptor(
      oneof: any /*com.google.protobuf.Descriptors$OneofDescriptor*/
    ): any; /*com.google.protobuf.Descriptors$FieldDescriptor*/
    getRepeatedField(
      field: any /*com.google.protobuf.Descriptors$FieldDescriptor*/,
      index: int
    ): any; /*java.lang.Object*/
    getRepeatedFieldBuilder(
      field: any /*com.google.protobuf.Descriptors$FieldDescriptor*/,
      index: int
    ): any; /*com.google.protobuf.Message$Builder*/
    getRepeatedFieldCount(field: any /*com.google.protobuf.Descriptors$FieldDescriptor*/): int;
    getUnknownFields(): any; /*com.google.protobuf.UnknownFieldSet*/
    hasField(field: any /*com.google.protobuf.Descriptors$FieldDescriptor*/): boolean;
    hasOneof(oneof: any /*com.google.protobuf.Descriptors$OneofDescriptor*/): boolean;
    isInitialized(): boolean;
    mergeDelimitedFrom(input: any /*java.io.InputStream*/): boolean;
    mergeDelimitedFrom(
      input: any /*java.io.InputStream*/,
      extensionRegistry: any /*com.google.protobuf.ExtensionRegistryLite*/
    ): boolean;
    mergeFrom(other: any /*com.google.protobuf.Message*/): DynamicMessage$Builder;
    mergeFrom<BuilderType>(data: any /*com.google.protobuf.ByteString*/): BuilderType;
    mergeFrom<BuilderType>(
      data: any /*com.google.protobuf.ByteString*/,
      extensionRegistry: any /*com.google.protobuf.ExtensionRegistryLite*/
    ): BuilderType;
    mergeFrom<BuilderType>(data: bytearray): BuilderType;
    mergeFrom<BuilderType>(
      data: bytearray,
      extensionRegistry: any /*com.google.protobuf.ExtensionRegistryLite*/
    ): BuilderType;
    mergeFrom<BuilderType>(data: bytearray, off: int, len: int): BuilderType;
    mergeFrom<BuilderType>(
      data: bytearray,
      off: int,
      len: int,
      extensionRegistry: any /*com.google.protobuf.ExtensionRegistryLite*/
    ): BuilderType;
    mergeFrom<BuilderType>(input: any /*com.google.protobuf.CodedInputStream*/): BuilderType;
    mergeFrom<BuilderType>(
      input: any /*com.google.protobuf.CodedInputStream*/,
      extensionRegistry: any /*com.google.protobuf.ExtensionRegistryLite*/
    ): BuilderType;
    mergeFrom<BuilderType>(input: any /*java.io.InputStream*/): BuilderType;
    mergeFrom<BuilderType>(
      input: any /*java.io.InputStream*/,
      extensionRegistry: any /*com.google.protobuf.ExtensionRegistryLite*/
    ): BuilderType;
    mergeFrom<BuilderType>(other: any /*com.google.protobuf.MessageLite*/): BuilderType;
    mergeUnknownFields(unknownFields: any /*com.google.protobuf.UnknownFieldSet*/): DynamicMessage$Builder;
    newBuilderForField(field: any /*com.google.protobuf.Descriptors$FieldDescriptor*/): DynamicMessage$Builder;
    setField(
      field: any /*com.google.protobuf.Descriptors$FieldDescriptor*/,
      value: any /*java.lang.Object*/
    ): DynamicMessage$Builder;
    setRepeatedField(
      field: any /*com.google.protobuf.Descriptors$FieldDescriptor*/,
      index: int,
      value: any /*java.lang.Object*/
    ): DynamicMessage$Builder;
    setUnknownFields(unknownFields: any /*com.google.protobuf.UnknownFieldSet*/): DynamicMessage$Builder;
    toString(): string;
  } // end DynamicMessage$Builder
} // end namespace com.google.protobuf
declare namespace io.gatling.http.client {
  class Request /* extends java.lang.Object*/ {
    copyWithCopiedHeaders(): Request;
    copyWithHttp2PriorKnowledge(arg0: any /*io.gatling.http.client.Http2PriorKnowledge*/): Request;
    copyWithNewBody(arg0: io.gatling.http.client.body.RequestBody): Request;
    copyWithNewUri(arg0: any /*io.gatling.http.client.uri.Uri*/): Request;
    equals(arg0: any /*java.lang.Object*/): boolean;
    getBody(): io.gatling.http.client.body.RequestBody;
    getCookies(): java.util.List<io.netty.handler.codec.http.cookie.Cookie>;
    getHeaders(): io.netty.handler.codec.http.HttpHeaders;
    getHttp2FlowControlWindows(): any; /*io.gatling.http.client.Http2FlowControlWindows*/
    getHttp2PriorKnowledge(): any; /*io.gatling.http.client.Http2PriorKnowledge*/
    getLocalAddresses(): any; /*io.gatling.http.client.LocalAddresses*/
    getMethod(): any; /*io.netty.handler.codec.http.HttpMethod*/
    getName(): string;
    getNameResolver(): any; /*io.gatling.http.client.resolver.InetAddressNameResolver*/
    getProxyProtocolSourceIpV4Address(): string;
    getProxyProtocolSourceIpV6Address(): string;
    getProxyServer(): any; /*io.gatling.http.client.proxy.ProxyServer*/
    getRealm(): any; /*io.gatling.http.client.realm.Realm*/
    getReferrer(): any; /*io.gatling.http.client.referrer.Referrer*/
    getRequestTimeout(): long;
    getSignatureCalculator(): Func<Request, Request>;
    getUri(): any; /*io.gatling.http.client.uri.Uri*/
    getUserCookieHeader(): string;
    getWsSubprotocol(): string;
    isAutoOrigin(): boolean;
    isHttp2Enabled(): boolean;
    toString(): string;
  } // end Request
} // end namespace io.gatling.http.client
declare namespace io.gatling.http.client.body {
  interface RequestBody {
    build(arg0: any /*io.netty.buffer.ByteBufAllocator*/): any /*io.gatling.http.client.body.WritableContent*/;
    getBytes(): bytearray;
    getPatchedContentType(): any /*java.lang.CharSequence*/;
    newBuilder(): any /*io.gatling.http.client.body.RequestBodyBuilder*/;
    print(arg0: int): string;
  } // end RequestBody
} // end namespace io.gatling.http.client.body
declare namespace io.gatling.http.response {
  class Response /* extends java.lang.Object implements HttpResult, scala.Product, java.io.Serializable*/ {
    body(): ResponseBody;
    canEqual(x$1: any /*java.lang.Object*/): boolean;
    checksum(algorithm: any /*io.gatling.core.check.ChecksumAlgorithm*/): any; /*scala.Option*/
    checksums(): any; /*scala.collection.immutable.Map*/
    cookies(): any; /*scala.collection.immutable.List*/
    copy(
      request: io.gatling.http.client.Request,
      startTimestamp: long,
      endTimestamp: long,
      status: io.netty.handler.codec.http.HttpResponseStatus,
      headers: io.netty.handler.codec.http.HttpHeaders,
      body: ResponseBody,
      checksums: any /*scala.collection.immutable.Map*/,
      isHttp2: boolean
    ): Response;
    endTimestamp(): long;
    equals(x$1: any /*java.lang.Object*/): boolean;
    header(name: any /*java.lang.CharSequence*/): any; /*scala.Option*/
    headers(): io.netty.handler.codec.http.HttpHeaders;
    headers(name: any /*java.lang.CharSequence*/): any; /*scala.collection.immutable.Seq*/
    isHttp2(): boolean;
    isRedirect(): boolean;
    lastModifiedOrEtag(protocol: any /*io.gatling.http.protocol.HttpProtocol*/): any; /*scala.Option*/
    productArity(): int;
    productElement(x$1: int): any; /*java.lang.Object*/
    productElementName(x$1: int): string;
    productElementNames(): any; /*scala.collection.Iterator*/
    productIterator(): any; /*scala.collection.Iterator*/
    productPrefix(): string;
    request(): io.gatling.http.client.Request;
    startTimestamp(): long;
    status(): io.netty.handler.codec.http.HttpResponseStatus;
    toString(): string;
  } // end Response
} // end namespace io.gatling.http.response
declare namespace io.gatling.http.response {
  interface ResponseBody {
    bytes(): bytearray;
    chars(): chararray;
    charset(): any /*java.nio.charset.Charset*/;
    length(): int;
    stream(): any /*java.io.InputStream*/;
    string(): string;
  } // end ResponseBody
} // end namespace io.gatling.http.response
declare namespace io.gatling.javaapi.browser {
  class Browser /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(...arg0: BrowserStep[]): io.gatling.javaapi.core.ActionBuilder;
    on(arg0: java.util.List<BrowserStep>): io.gatling.javaapi.core.ActionBuilder;
    toString(): string;
  } // end Browser
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class BrowserAction /* extends BrowserStep*/ {
    asScala(): any; /*io.gatling.browser.dsl.BrowserAction*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end BrowserAction
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class BrowserDsl /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end BrowserDsl
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class BrowserProtocolBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ProtocolBuilder*/ {
    acceptDialogs(): BrowserProtocolBuilder;
    applicationHosts(arg0: string, ...arg1: string[]): BrowserProtocolBuilder;
    args(...arg0: string[]): BrowserProtocolBuilder;
    autoCpuSplit(arg0: boolean): BrowserProtocolBuilder;
    blockHosts(...arg0: string[]): BrowserProtocolBuilder;
    blockKnownThirdParties(): BrowserProtocolBuilder;
    browserUsersPerCpu(arg0: double): BrowserProtocolBuilder;
    browsersPath(arg0: string): BrowserProtocolBuilder;
    channel(arg0: string): BrowserProtocolBuilder;
    chromium(): BrowserProtocolBuilder;
    colorScheme(arg0: any /*io.gatling.javaapi.browser.ColorScheme*/): BrowserProtocolBuilder;
    cpus(arg0: string): BrowserProtocolBuilder;
    defaultTimeout(arg0: java.time.Duration): BrowserProtocolBuilder;
    defaultTimeout(arg0: long): BrowserProtocolBuilder;
    device(arg0: string): BrowserProtocolBuilder;
    dismissDialogs(): BrowserProtocolBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    executablePath(arg0: string): BrowserProtocolBuilder;
    expectTimeout(arg0: java.time.Duration): BrowserProtocolBuilder;
    expectTimeout(arg0: long): BrowserProtocolBuilder;
    extraHTTPHeaders(arg0: java.util.Map<string, string>): BrowserProtocolBuilder;
    failOnApiCallErrors(arg0: boolean): BrowserProtocolBuilder;
    firefox(): BrowserProtocolBuilder;
    geolocation(arg0: double, arg1: double): BrowserProtocolBuilder;
    geolocation(arg0: double, arg1: double, arg2: double): BrowserProtocolBuilder;
    headless(arg0: boolean): BrowserProtocolBuilder;
    httpCredentials(arg0: string, arg1: string): BrowserProtocolBuilder;
    ignoreApiCallErrors(arg0: string, ...arg1: string[]): BrowserProtocolBuilder;
    ignoreApiCallErrors(arg0: string, arg1: int, ...arg2: int[]): BrowserProtocolBuilder;
    ignoreHTTPSErrors(): BrowserProtocolBuilder;
    installBrowsers(arg0: boolean): BrowserProtocolBuilder;
    javaScriptEnabled(arg0: boolean): BrowserProtocolBuilder;
    launchTimeout(arg0: java.time.Duration): BrowserProtocolBuilder;
    launchTimeout(arg0: long): BrowserProtocolBuilder;
    locale(arg0: string): BrowserProtocolBuilder;
    maxBrowsers(arg0: int): BrowserProtocolBuilder;
    maxContextsPerBrowser(arg0: int): BrowserProtocolBuilder;
    noViewport(): BrowserProtocolBuilder;
    oomScoreAdj(arg0: int): BrowserProtocolBuilder;
    permissions(...arg0: string[]): BrowserProtocolBuilder;
    protocol(): any; /*io.gatling.core.protocol.Protocol*/
    screenshotsDirectory(arg0: string): BrowserProtocolBuilder;
    screenshotsOnKo(arg0: boolean): BrowserProtocolBuilder;
    stepMetrics(arg0: boolean): BrowserProtocolBuilder;
    testIdAttribute(arg0: string): BrowserProtocolBuilder;
    timezoneId(arg0: string): BrowserProtocolBuilder;
    toString(): string;
    userAgent(arg0: string): BrowserProtocolBuilder;
    v8OptimizeForSize(arg0: boolean): BrowserProtocolBuilder;
    viewportSize(arg0: int, arg1: int): BrowserProtocolBuilder;
    webVitals(arg0: boolean): BrowserProtocolBuilder;
    webkit(): BrowserProtocolBuilder;
  } // end BrowserProtocolBuilder
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class BrowserStep /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.browser.dsl.BrowserStep*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end BrowserStep
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class Dialog /* extends java.lang.Object*/ {
    accept(): void;
    accept(arg0: Func<io.gatling.javaapi.core.Session, string>): void;
    accept(arg0: string): void;
    defaultValue(): string;
    dismiss(): void;
    equals(arg0: any /*java.lang.Object*/): boolean;
    message(): string;
    toString(): string;
    type(): string;
  } // end Dialog
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class ExtractStep /* extends BrowserStep*/ {
    asScala(): any; /*io.gatling.browser.dsl.BrowserStep*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    saveAs(arg0: string): ExtractStep;
    toString(): string;
  } // end ExtractStep
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class FilePayload /* extends java.lang.Object*/ {
    readonly buffer: bytearray;
    readonly mimeType: string;
    readonly name: string;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end FilePayload
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class FrameLocator /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.browser.locator.FrameLocator*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    getByAltText(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByAltText(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByAltTextOptions*/
    ): Locator;
    getByAltText(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByAltText(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByAltTextOptions*/
    ): Locator;
    getByAltText(arg0: string): Locator;
    getByAltText(arg0: string, arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByAltTextOptions*/): Locator;
    getByLabel(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByLabel(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByLabelOptions*/
    ): Locator;
    getByLabel(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByLabel(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByLabelOptions*/
    ): Locator;
    getByLabel(arg0: string): Locator;
    getByLabel(arg0: string, arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByLabelOptions*/): Locator;
    getByPlaceholder(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByPlaceholder(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByPlaceholderOptions*/
    ): Locator;
    getByPlaceholder(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByPlaceholder(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByPlaceholderOptions*/
    ): Locator;
    getByPlaceholder(arg0: string): Locator;
    getByPlaceholder(
      arg0: string,
      arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByPlaceholderOptions*/
    ): Locator;
    getByRole(arg0: any /*io.gatling.javaapi.browser.AriaRole*/): Locator;
    getByRole(
      arg0: any /*io.gatling.javaapi.browser.AriaRole*/,
      arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByRoleOptions*/
    ): Locator;
    getByTestId(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByTestId(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByTestId(arg0: string): Locator;
    getByText(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByText(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByTextOptions*/
    ): Locator;
    getByText(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByText(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByTextOptions*/
    ): Locator;
    getByText(arg0: string): Locator;
    getByText(arg0: string, arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByTextOptions*/): Locator;
    getByTitle(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByTitle(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByTitleOptions*/
    ): Locator;
    getByTitle(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByTitle(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByTitleOptions*/
    ): Locator;
    getByTitle(arg0: string): Locator;
    getByTitle(arg0: string, arg1: any /*io.gatling.javaapi.browser.FrameLocator$GetByTitleOptions*/): Locator;
    locator(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    locator(arg0: Locator): Locator;
    locator(arg0: string): Locator;
    owner(): Locator;
    toString(): string;
  } // end FrameLocator
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class Locator /* extends java.lang.Object*/ {
    and(arg0: Locator): Locator;
    asScala(): any; /*io.gatling.browser.locator.Locator*/
    check(): BrowserAction;
    check(arg0: any /*io.gatling.javaapi.browser.Locator$CheckOptions*/): BrowserAction;
    clear(): BrowserAction;
    clear(arg0: any /*io.gatling.javaapi.browser.Locator$ClearOptions*/): BrowserAction;
    click(): BrowserAction;
    click(arg0: any /*io.gatling.javaapi.browser.Locator$ClickOptions*/): BrowserAction;
    contentFrame(): FrameLocator;
    count(): ExtractStep;
    dblclick(): BrowserAction;
    dblclick(arg0: any /*io.gatling.javaapi.browser.Locator$DblclickOptions*/): BrowserAction;
    dispatchEvent(arg0: string): BrowserAction;
    dispatchEvent(arg0: string, arg1: any /*java.lang.Object*/): BrowserAction;
    dispatchEvent(
      arg0: string,
      arg1: any /*java.lang.Object*/,
      arg2: any /*io.gatling.javaapi.browser.Locator$DispatchEventOptions*/
    ): BrowserAction;
    dragTo(arg0: Locator): BrowserAction;
    dragTo(arg0: Locator, arg1: any /*io.gatling.javaapi.browser.Locator$DragToOptions*/): BrowserAction;
    equals(arg0: any /*java.lang.Object*/): boolean;
    fill(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserAction;
    fill(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Locator$FillOptions*/
    ): BrowserAction;
    fill(arg0: string): BrowserAction;
    fill(arg0: string, arg1: any /*io.gatling.javaapi.browser.Locator$FillOptions*/): BrowserAction;
    filter(arg0: any /*io.gatling.javaapi.browser.Locator$FilterOptions*/): Locator;
    first(): Locator;
    focus(): BrowserAction;
    focus(arg0: any /*io.gatling.javaapi.browser.Locator$FocusOptions*/): BrowserAction;
    getAttribute(arg0: Func<io.gatling.javaapi.core.Session, string>): ExtractStep;
    getAttribute(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Locator$GetAttributeOptions*/
    ): ExtractStep;
    getAttribute(arg0: string): ExtractStep;
    getAttribute(arg0: string, arg1: any /*io.gatling.javaapi.browser.Locator$GetAttributeOptions*/): ExtractStep;
    getByAltText(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByAltText(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Locator$GetByAltTextOptions*/
    ): Locator;
    getByAltText(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByAltText(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.Locator$GetByAltTextOptions*/
    ): Locator;
    getByAltText(arg0: string): Locator;
    getByAltText(arg0: string, arg1: any /*io.gatling.javaapi.browser.Locator$GetByAltTextOptions*/): Locator;
    getByLabel(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByLabel(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Locator$GetByLabelOptions*/
    ): Locator;
    getByLabel(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByLabel(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.Locator$GetByLabelOptions*/
    ): Locator;
    getByLabel(arg0: string): Locator;
    getByLabel(arg0: string, arg1: any /*io.gatling.javaapi.browser.Locator$GetByLabelOptions*/): Locator;
    getByPlaceholder(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByPlaceholder(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Locator$GetByPlaceholderOptions*/
    ): Locator;
    getByPlaceholder(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByPlaceholder(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.Locator$GetByPlaceholderOptions*/
    ): Locator;
    getByPlaceholder(arg0: string): Locator;
    getByPlaceholder(arg0: string, arg1: any /*io.gatling.javaapi.browser.Locator$GetByPlaceholderOptions*/): Locator;
    getByRole(arg0: any /*io.gatling.javaapi.browser.AriaRole*/): Locator;
    getByRole(
      arg0: any /*io.gatling.javaapi.browser.AriaRole*/,
      arg1: any /*io.gatling.javaapi.browser.Locator$GetByRoleOptions*/
    ): Locator;
    getByTestId(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByTestId(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByTestId(arg0: string): Locator;
    getByText(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByText(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Locator$GetByTextOptions*/
    ): Locator;
    getByText(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByText(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.Locator$GetByTextOptions*/
    ): Locator;
    getByText(arg0: string): Locator;
    getByText(arg0: string, arg1: any /*io.gatling.javaapi.browser.Locator$GetByTextOptions*/): Locator;
    getByTitle(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByTitle(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Locator$GetByTitleOptions*/
    ): Locator;
    getByTitle(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByTitle(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.Locator$GetByTitleOptions*/
    ): Locator;
    getByTitle(arg0: string): Locator;
    getByTitle(arg0: string, arg1: any /*io.gatling.javaapi.browser.Locator$GetByTitleOptions*/): Locator;
    hover(): BrowserAction;
    hover(arg0: any /*io.gatling.javaapi.browser.Locator$HoverOptions*/): BrowserAction;
    innerText(): ExtractStep;
    innerText(arg0: any /*io.gatling.javaapi.browser.Locator$InnerTextOptions*/): ExtractStep;
    inputValue(): ExtractStep;
    inputValue(arg0: any /*io.gatling.javaapi.browser.Locator$InputValueOptions*/): ExtractStep;
    last(): Locator;
    locator(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    locator(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Locator$LocatorOptions*/
    ): Locator;
    locator(arg0: Locator): Locator;
    locator(arg0: Locator, arg1: any /*io.gatling.javaapi.browser.Locator$LocatorOptions*/): Locator;
    locator(arg0: string): Locator;
    locator(arg0: string, arg1: any /*io.gatling.javaapi.browser.Locator$LocatorOptions*/): Locator;
    nth(arg0: int): Locator;
    or(arg0: Locator): Locator;
    press(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserAction;
    press(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Locator$PressOptions*/
    ): BrowserAction;
    press(arg0: string): BrowserAction;
    press(arg0: string, arg1: any /*io.gatling.javaapi.browser.Locator$PressOptions*/): BrowserAction;
    pressSequentially(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserAction;
    pressSequentially(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Locator$PressSequentiallyOptions*/
    ): BrowserAction;
    pressSequentially(arg0: string): BrowserAction;
    pressSequentially(
      arg0: string,
      arg1: any /*io.gatling.javaapi.browser.Locator$PressSequentiallyOptions*/
    ): BrowserAction;
    scrollIntoViewIfNeeded(): BrowserAction;
    scrollIntoViewIfNeeded(
      arg0: any /*io.gatling.javaapi.browser.Locator$ScrollIntoViewIfNeededOptions*/
    ): BrowserAction;
    selectOption(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserAction;
    selectOption(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Locator$SelectOptionOptions*/
    ): BrowserAction;
    selectOption(arg0: SelectOption): BrowserAction;
    selectOption(
      arg0: SelectOption,
      arg1: any /*io.gatling.javaapi.browser.Locator$SelectOptionOptions*/
    ): BrowserAction;
    selectOption(arg0: SelectOption[]): BrowserAction;
    selectOption(
      arg0: SelectOption[],
      arg1: any /*io.gatling.javaapi.browser.Locator$SelectOptionOptions*/
    ): BrowserAction;
    selectOption(arg0: string): BrowserAction;
    selectOption(arg0: string, arg1: any /*io.gatling.javaapi.browser.Locator$SelectOptionOptions*/): BrowserAction;
    selectOption(arg0: string[]): BrowserAction;
    selectOption(arg0: string[], arg1: any /*io.gatling.javaapi.browser.Locator$SelectOptionOptions*/): BrowserAction;
    setChecked(arg0: boolean): BrowserAction;
    setChecked(arg0: boolean, arg1: any /*io.gatling.javaapi.browser.Locator$SetCheckedOptions*/): BrowserAction;
    setInputFiles(arg0: FilePayload): BrowserAction;
    setInputFiles(
      arg0: FilePayload,
      arg1: any /*io.gatling.javaapi.browser.Locator$SetInputFilesOptions*/
    ): BrowserAction;
    setInputFiles(arg0: FilePayload[]): BrowserAction;
    setInputFiles(
      arg0: FilePayload[],
      arg1: any /*io.gatling.javaapi.browser.Locator$SetInputFilesOptions*/
    ): BrowserAction;
    setInputFiles(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserAction;
    setInputFiles(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Locator$SetInputFilesOptions*/
    ): BrowserAction;
    setInputFiles(arg0: any /*java.nio.file.Path*/): BrowserAction;
    setInputFiles(
      arg0: any /*java.nio.file.Path*/,
      arg1: any /*io.gatling.javaapi.browser.Locator$SetInputFilesOptions*/
    ): BrowserAction;
    setInputFiles(arg0: any /*java.nio.file.Path*/[]): BrowserAction;
    setInputFiles(
      arg0: any /*java.nio.file.Path*/[],
      arg1: any /*io.gatling.javaapi.browser.Locator$SetInputFilesOptions*/
    ): BrowserAction;
    setInputFiles(arg0: string): BrowserAction;
    setInputFiles(arg0: string, arg1: any /*io.gatling.javaapi.browser.Locator$SetInputFilesOptions*/): BrowserAction;
    setInputFiles(arg0: string[]): BrowserAction;
    setInputFiles(arg0: string[], arg1: any /*io.gatling.javaapi.browser.Locator$SetInputFilesOptions*/): BrowserAction;
    textContent(): ExtractStep;
    textContent(arg0: any /*io.gatling.javaapi.browser.Locator$TextContentOptions*/): ExtractStep;
    toString(): string;
    uncheck(): BrowserAction;
    uncheck(arg0: any /*io.gatling.javaapi.browser.Locator$UncheckOptions*/): BrowserAction;
    waitFor(): BrowserAction;
    waitFor(arg0: any /*io.gatling.javaapi.browser.Locator$WaitForOptions*/): BrowserAction;
  } // end Locator
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class LocatorAssertions /* extends java.lang.Object*/ {
    containsClass(arg0: java.util.List<string>): BrowserStep;
    containsClass(
      arg0: java.util.List<string>,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$ContainsClassOptions*/
    ): BrowserStep;
    containsClass(arg0: string): BrowserStep;
    containsClass(
      arg0: string,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$ContainsClassOptions*/
    ): BrowserStep;
    containsText(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserStep;
    containsText(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$ContainsTextOptions*/
    ): BrowserStep;
    containsText(arg0: any /*java.util.regex.Pattern*/): BrowserStep;
    containsText(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$ContainsTextOptions*/
    ): BrowserStep;
    containsText(arg0: any /*java.util.regex.Pattern*/[]): BrowserStep;
    containsText(
      arg0: any /*java.util.regex.Pattern*/[],
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$ContainsTextOptions*/
    ): BrowserStep;
    containsText(arg0: string): BrowserStep;
    containsText(
      arg0: string,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$ContainsTextOptions*/
    ): BrowserStep;
    containsText(arg0: string[]): BrowserStep;
    containsText(
      arg0: string[],
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$ContainsTextOptions*/
    ): BrowserStep;
    equals(arg0: any /*java.lang.Object*/): boolean;
    hasAccessibleDescription(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserStep;
    hasAccessibleDescription(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasAccessibleDescriptionOptions*/
    ): BrowserStep;
    hasAccessibleDescription(arg0: any /*java.util.regex.Pattern*/): BrowserStep;
    hasAccessibleDescription(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasAccessibleDescriptionOptions*/
    ): BrowserStep;
    hasAccessibleDescription(arg0: string): BrowserStep;
    hasAccessibleDescription(
      arg0: string,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasAccessibleDescriptionOptions*/
    ): BrowserStep;
    hasAccessibleErrorMessage(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserStep;
    hasAccessibleErrorMessage(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasAccessibleErrorMessageOptions*/
    ): BrowserStep;
    hasAccessibleErrorMessage(arg0: any /*java.util.regex.Pattern*/): BrowserStep;
    hasAccessibleErrorMessage(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasAccessibleErrorMessageOptions*/
    ): BrowserStep;
    hasAccessibleErrorMessage(arg0: string): BrowserStep;
    hasAccessibleErrorMessage(
      arg0: string,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasAccessibleErrorMessageOptions*/
    ): BrowserStep;
    hasAccessibleName(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserStep;
    hasAccessibleName(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasAccessibleNameOptions*/
    ): BrowserStep;
    hasAccessibleName(arg0: any /*java.util.regex.Pattern*/): BrowserStep;
    hasAccessibleName(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasAccessibleNameOptions*/
    ): BrowserStep;
    hasAccessibleName(arg0: string): BrowserStep;
    hasAccessibleName(
      arg0: string,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasAccessibleNameOptions*/
    ): BrowserStep;
    hasAttribute(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): BrowserStep;
    hasAttribute(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: any /*io.gatling.javaapi.browser.LocatorAssertions$HasAttributeOptions*/
    ): BrowserStep;
    hasAttribute(arg0: string, arg1: any /*java.util.regex.Pattern*/): BrowserStep;
    hasAttribute(
      arg0: string,
      arg1: any /*java.util.regex.Pattern*/,
      arg2: any /*io.gatling.javaapi.browser.LocatorAssertions$HasAttributeOptions*/
    ): BrowserStep;
    hasAttribute(arg0: string, arg1: string): BrowserStep;
    hasAttribute(
      arg0: string,
      arg1: string,
      arg2: any /*io.gatling.javaapi.browser.LocatorAssertions$HasAttributeOptions*/
    ): BrowserStep;
    hasCSS(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): BrowserStep;
    hasCSS(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: any /*io.gatling.javaapi.browser.LocatorAssertions$HasCSSOptions*/
    ): BrowserStep;
    hasCSS(arg0: string, arg1: any /*java.util.regex.Pattern*/): BrowserStep;
    hasCSS(
      arg0: string,
      arg1: any /*java.util.regex.Pattern*/,
      arg2: any /*io.gatling.javaapi.browser.LocatorAssertions$HasCSSOptions*/
    ): BrowserStep;
    hasCSS(arg0: string, arg1: string): BrowserStep;
    hasCSS(
      arg0: string,
      arg1: string,
      arg2: any /*io.gatling.javaapi.browser.LocatorAssertions$HasCSSOptions*/
    ): BrowserStep;
    hasClass(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserStep;
    hasClass(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasClassOptions*/
    ): BrowserStep;
    hasClass(arg0: any /*java.util.regex.Pattern*/): BrowserStep;
    hasClass(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasClassOptions*/
    ): BrowserStep;
    hasClass(arg0: any /*java.util.regex.Pattern*/[]): BrowserStep;
    hasClass(
      arg0: any /*java.util.regex.Pattern*/[],
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasClassOptions*/
    ): BrowserStep;
    hasClass(arg0: string): BrowserStep;
    hasClass(arg0: string, arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasClassOptions*/): BrowserStep;
    hasClass(arg0: string[]): BrowserStep;
    hasClass(arg0: string[], arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasClassOptions*/): BrowserStep;
    hasCount(arg0: int): BrowserStep;
    hasCount(arg0: int, arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasCountOptions*/): BrowserStep;
    hasId(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserStep;
    hasId(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasIdOptions*/
    ): BrowserStep;
    hasId(arg0: any /*java.util.regex.Pattern*/): BrowserStep;
    hasId(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasIdOptions*/
    ): BrowserStep;
    hasId(arg0: string): BrowserStep;
    hasId(arg0: string, arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasIdOptions*/): BrowserStep;
    hasRole(arg0: any /*io.gatling.javaapi.browser.AriaRole*/): BrowserStep;
    hasRole(
      arg0: any /*io.gatling.javaapi.browser.AriaRole*/,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasRoleOptions*/
    ): BrowserStep;
    hasText(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserStep;
    hasText(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasTextOptions*/
    ): BrowserStep;
    hasText(arg0: any /*java.util.regex.Pattern*/): BrowserStep;
    hasText(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasTextOptions*/
    ): BrowserStep;
    hasText(arg0: any /*java.util.regex.Pattern*/[]): BrowserStep;
    hasText(
      arg0: any /*java.util.regex.Pattern*/[],
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasTextOptions*/
    ): BrowserStep;
    hasText(arg0: string): BrowserStep;
    hasText(arg0: string, arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasTextOptions*/): BrowserStep;
    hasText(arg0: string[]): BrowserStep;
    hasText(arg0: string[], arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasTextOptions*/): BrowserStep;
    hasValue(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserStep;
    hasValue(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasValueOptions*/
    ): BrowserStep;
    hasValue(arg0: any /*java.util.regex.Pattern*/): BrowserStep;
    hasValue(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasValueOptions*/
    ): BrowserStep;
    hasValue(arg0: string): BrowserStep;
    hasValue(arg0: string, arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasValueOptions*/): BrowserStep;
    hasValues(arg0: any /*java.util.regex.Pattern*/[]): BrowserStep;
    hasValues(
      arg0: any /*java.util.regex.Pattern*/[],
      arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasValuesOptions*/
    ): BrowserStep;
    hasValues(arg0: string[]): BrowserStep;
    hasValues(arg0: string[], arg1: any /*io.gatling.javaapi.browser.LocatorAssertions$HasValuesOptions*/): BrowserStep;
    isAttached(): BrowserStep;
    isAttached(arg0: any /*io.gatling.javaapi.browser.LocatorAssertions$IsAttachedOptions*/): BrowserStep;
    isChecked(): BrowserStep;
    isChecked(arg0: any /*io.gatling.javaapi.browser.LocatorAssertions$IsCheckedOptions*/): BrowserStep;
    isDisabled(): BrowserStep;
    isDisabled(arg0: any /*io.gatling.javaapi.browser.LocatorAssertions$IsDisabledOptions*/): BrowserStep;
    isEditable(): BrowserStep;
    isEditable(arg0: any /*io.gatling.javaapi.browser.LocatorAssertions$IsEditableOptions*/): BrowserStep;
    isEmpty(): BrowserStep;
    isEmpty(arg0: any /*io.gatling.javaapi.browser.LocatorAssertions$IsEmptyOptions*/): BrowserStep;
    isEnabled(): BrowserStep;
    isEnabled(arg0: any /*io.gatling.javaapi.browser.LocatorAssertions$IsEnabledOptions*/): BrowserStep;
    isFocused(): BrowserStep;
    isFocused(arg0: any /*io.gatling.javaapi.browser.LocatorAssertions$IsFocusedOptions*/): BrowserStep;
    isHidden(): BrowserStep;
    isHidden(arg0: any /*io.gatling.javaapi.browser.LocatorAssertions$IsHiddenOptions*/): BrowserStep;
    isInViewport(): BrowserStep;
    isInViewport(arg0: any /*io.gatling.javaapi.browser.LocatorAssertions$IsInViewportOptions*/): BrowserStep;
    isVisible(): BrowserStep;
    isVisible(arg0: any /*io.gatling.javaapi.browser.LocatorAssertions$IsVisibleOptions*/): BrowserStep;
    not(): LocatorAssertions;
    toString(): string;
  } // end LocatorAssertions
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class NavigateStep /* extends BrowserAction*/ {
    asScala(): any; /*io.gatling.browser.dsl.BrowserAction*/
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): NavigateStep;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): NavigateStep;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end NavigateStep
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class Page /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.browser.dsl.Page*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    evaluate(arg0: Func<io.gatling.javaapi.core.Session, string>): ExtractStep;
    evaluate(arg0: string): ExtractStep;
    evaluate(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): ExtractStep;
    evaluate(arg0: string, arg1: any /*java.lang.Object*/): ExtractStep;
    frameLocator(arg0: Func<io.gatling.javaapi.core.Session, string>): FrameLocator;
    frameLocator(arg0: string): FrameLocator;
    getByAltText(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByAltText(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Page$GetByAltTextOptions*/
    ): Locator;
    getByAltText(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByAltText(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.Page$GetByAltTextOptions*/
    ): Locator;
    getByAltText(arg0: string): Locator;
    getByAltText(arg0: string, arg1: any /*io.gatling.javaapi.browser.Page$GetByAltTextOptions*/): Locator;
    getByLabel(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByLabel(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Page$GetByLabelOptions*/
    ): Locator;
    getByLabel(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByLabel(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.Page$GetByLabelOptions*/
    ): Locator;
    getByLabel(arg0: string): Locator;
    getByLabel(arg0: string, arg1: any /*io.gatling.javaapi.browser.Page$GetByLabelOptions*/): Locator;
    getByPlaceholder(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByPlaceholder(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Page$GetByPlaceholderOptions*/
    ): Locator;
    getByPlaceholder(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByPlaceholder(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.Page$GetByPlaceholderOptions*/
    ): Locator;
    getByPlaceholder(arg0: string): Locator;
    getByPlaceholder(arg0: string, arg1: any /*io.gatling.javaapi.browser.Page$GetByPlaceholderOptions*/): Locator;
    getByRole(arg0: any /*io.gatling.javaapi.browser.AriaRole*/): Locator;
    getByRole(
      arg0: any /*io.gatling.javaapi.browser.AriaRole*/,
      arg1: any /*io.gatling.javaapi.browser.Page$GetByRoleOptions*/
    ): Locator;
    getByTestId(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByTestId(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByTestId(arg0: string): Locator;
    getByText(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByText(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Page$GetByTextOptions*/
    ): Locator;
    getByText(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByText(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.Page$GetByTextOptions*/
    ): Locator;
    getByText(arg0: string): Locator;
    getByText(arg0: string, arg1: any /*io.gatling.javaapi.browser.Page$GetByTextOptions*/): Locator;
    getByTitle(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    getByTitle(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Page$GetByTitleOptions*/
    ): Locator;
    getByTitle(arg0: any /*java.util.regex.Pattern*/): Locator;
    getByTitle(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.Page$GetByTitleOptions*/
    ): Locator;
    getByTitle(arg0: string): Locator;
    getByTitle(arg0: string, arg1: any /*io.gatling.javaapi.browser.Page$GetByTitleOptions*/): Locator;
    goBack(): NavigateStep;
    goBack(arg0: any /*io.gatling.javaapi.browser.Page$GoBackOptions*/): NavigateStep;
    goForward(): NavigateStep;
    goForward(arg0: any /*io.gatling.javaapi.browser.Page$GoForwardOptions*/): NavigateStep;
    locator(arg0: Func<io.gatling.javaapi.core.Session, string>): Locator;
    locator(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Page$LocatorOptions*/
    ): Locator;
    locator(arg0: string): Locator;
    locator(arg0: string, arg1: any /*io.gatling.javaapi.browser.Page$LocatorOptions*/): Locator;
    navigate(arg0: Func<io.gatling.javaapi.core.Session, string>): NavigateStep;
    navigate(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.Page$NavigateOptions*/
    ): NavigateStep;
    navigate(arg0: string): NavigateStep;
    navigate(arg0: string, arg1: any /*io.gatling.javaapi.browser.Page$NavigateOptions*/): NavigateStep;
    onDialog(arg0: Consumer<Dialog>): BrowserStep;
    onceDialog(arg0: Consumer<Dialog>): BrowserStep;
    reload(): NavigateStep;
    reload(arg0: any /*io.gatling.javaapi.browser.Page$ReloadOptions*/): NavigateStep;
    toString(): string;
    waitForDownload(arg0: BrowserAction, ...arg1: BrowserAction[]): BrowserAction;
    waitForDownload(
      arg0: any /*io.gatling.javaapi.browser.Page$WaitForDownloadOptions*/,
      arg1: BrowserAction,
      ...arg2: BrowserAction[]
    ): BrowserAction;
    waitForFunction(arg0: string): BrowserAction;
    waitForFunction(arg0: string, arg1: any /*java.lang.Object*/): BrowserAction;
    waitForFunction(
      arg0: string,
      arg1: any /*java.lang.Object*/,
      arg2: any /*io.gatling.javaapi.browser.Page$WaitForFunctionOptions*/
    ): BrowserAction;
    waitForLoadState(): BrowserAction;
    waitForLoadState(arg0: any /*io.gatling.javaapi.browser.LoadState*/): BrowserAction;
    waitForLoadState(
      arg0: any /*io.gatling.javaapi.browser.LoadState*/,
      arg1: any /*io.gatling.javaapi.browser.Page$WaitForLoadStateOptions*/
    ): BrowserAction;
    waitForPopup(arg0: BrowserAction, ...arg1: BrowserAction[]): BrowserAction;
    waitForPopup(
      arg0: any /*io.gatling.javaapi.browser.Page$WaitForPopupOptions*/,
      arg1: BrowserAction,
      ...arg2: BrowserAction[]
    ): BrowserAction;
    waitForResponse(arg0: Predicate<Response>, arg1: BrowserAction, ...arg2: BrowserAction[]): ResponseWaitStep;
    waitForResponse(
      arg0: Predicate<Response>,
      arg1: any /*io.gatling.javaapi.browser.Page$WaitForResponseOptions*/,
      arg2: BrowserAction,
      ...arg3: BrowserAction[]
    ): ResponseWaitStep;
    waitForResponse(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: BrowserAction,
      ...arg2: BrowserAction[]
    ): ResponseWaitStep;
    waitForResponse(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.Page$WaitForResponseOptions*/,
      arg2: BrowserAction,
      ...arg3: BrowserAction[]
    ): ResponseWaitStep;
    waitForResponse(arg0: string, arg1: BrowserAction, ...arg2: BrowserAction[]): ResponseWaitStep;
    waitForResponse(
      arg0: string,
      arg1: any /*io.gatling.javaapi.browser.Page$WaitForResponseOptions*/,
      arg2: BrowserAction,
      ...arg3: BrowserAction[]
    ): ResponseWaitStep;
    waitForURL(arg0: Predicate<string>): BrowserAction;
    waitForURL(arg0: Predicate<string>, arg1: any /*io.gatling.javaapi.browser.Page$WaitForURLOptions*/): BrowserAction;
    waitForURL(arg0: any /*java.util.regex.Pattern*/): BrowserAction;
    waitForURL(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.Page$WaitForURLOptions*/
    ): BrowserAction;
    waitForURL(arg0: string): BrowserAction;
    waitForURL(arg0: string, arg1: any /*io.gatling.javaapi.browser.Page$WaitForURLOptions*/): BrowserAction;
  } // end Page
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class PageAssertions /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    hasTitle(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserStep;
    hasTitle(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.PageAssertions$HasTitleOptions*/
    ): BrowserStep;
    hasTitle(arg0: any /*java.util.regex.Pattern*/): BrowserStep;
    hasTitle(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.PageAssertions$HasTitleOptions*/
    ): BrowserStep;
    hasTitle(arg0: string): BrowserStep;
    hasTitle(arg0: string, arg1: any /*io.gatling.javaapi.browser.PageAssertions$HasTitleOptions*/): BrowserStep;
    hasURL(arg0: Func<io.gatling.javaapi.core.Session, string>): BrowserStep;
    hasURL(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: any /*io.gatling.javaapi.browser.PageAssertions$HasURLOptions*/
    ): BrowserStep;
    hasURL(arg0: any /*java.util.regex.Pattern*/): BrowserStep;
    hasURL(
      arg0: any /*java.util.regex.Pattern*/,
      arg1: any /*io.gatling.javaapi.browser.PageAssertions$HasURLOptions*/
    ): BrowserStep;
    hasURL(arg0: string): BrowserStep;
    hasURL(arg0: string, arg1: any /*io.gatling.javaapi.browser.PageAssertions$HasURLOptions*/): BrowserStep;
    not(): PageAssertions;
    toString(): string;
  } // end PageAssertions
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class Position /* extends java.lang.Object*/ {
    x: double;
    y: double;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end Position
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class Request /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    headerValue(arg0: string): string;
    headers(): java.util.Map<string, string>;
    method(): string;
    postData(): string;
    resourceType(): string;
    toString(): string;
    url(): string;
  } // end Request
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class Response /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    headerValue(arg0: string): string;
    headers(): java.util.Map<string, string>;
    ok(): boolean;
    request(): Request;
    status(): int;
    statusText(): string;
    toString(): string;
    url(): string;
  } // end Response
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class ResponseWaitStep /* extends BrowserAction*/ {
    asScala(): any; /*io.gatling.browser.dsl.BrowserAction*/
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): ResponseWaitStep;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): ResponseWaitStep;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end ResponseWaitStep
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.browser {
  class SelectOption /* extends java.lang.Object*/ {
    index: int | null;
    label: string;
    value: string;
    equals(arg0: any /*java.lang.Object*/): boolean;
    setIndex(arg0: int): SelectOption;
    setLabel(arg0: string): SelectOption;
    setValue(arg0: string): SelectOption;
    toString(): string;
  } // end SelectOption
} // end namespace io.gatling.javaapi.browser
declare namespace io.gatling.javaapi.core {
  class Assertion$WithPath /* extends java.lang.Object*/ {
    allRequests(): Assertion$WithPathAndCountMetric;
    equals(arg0: any /*java.lang.Object*/): boolean;
    failedRequests(): Assertion$WithPathAndCountMetric;
    requestsPerSec(): Assertion$WithPathAndTarget<double | null>;
    responseTime(): Assertion$WithPathAndTimeMetric;
    successfulRequests(): Assertion$WithPathAndCountMetric;
    toString(): string;
  } // end Assertion$WithPath
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Assertion$WithPathAndCountMetric /* extends java.lang.Object*/ {
    count(): Assertion$WithPathAndTarget<long | null>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    percent(): Assertion$WithPathAndTarget<double | null>;
    toString(): string;
  } // end Assertion$WithPathAndCountMetric
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Assertion$WithPathAndTarget<T> /* extends java.lang.Object*/ {
    around(arg0: T, arg1: T): Assertion;
    around(arg0: T, arg1: T, arg2: boolean): Assertion;
    between(arg0: T, arg1: T): Assertion;
    between(arg0: T, arg1: T, arg2: boolean): Assertion;
    deviatesAround(arg0: T, arg1: double): Assertion;
    deviatesAround(arg0: T, arg1: double, arg2: boolean): Assertion;
    equals(arg0: any /*java.lang.Object*/): boolean;
    gt(arg0: T): Assertion;
    gte(arg0: T): Assertion;
    in(...arg0: T[]): Assertion;
    in(arg0: java.util.Set<T>): Assertion;
    is(arg0: T): Assertion;
    lt(arg0: T): Assertion;
    lte(arg0: T): Assertion;
    shouldBe(arg0: T): Assertion;
    toString(): string;
    within(...arg0: T[]): Assertion;
    within(arg0: java.util.Set<T>): Assertion;
  } // end Assertion$WithPathAndTarget
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Assertion$WithPathAndTimeMetric /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    max(): Assertion$WithPathAndTarget<int | null>;
    mean(): Assertion$WithPathAndTarget<int | null>;
    min(): Assertion$WithPathAndTarget<int | null>;
    percentile(arg0: double): Assertion$WithPathAndTarget<int | null>;
    percentile1(): Assertion$WithPathAndTarget<int | null>;
    percentile2(): Assertion$WithPathAndTarget<int | null>;
    percentile3(): Assertion$WithPathAndTarget<int | null>;
    percentile4(): Assertion$WithPathAndTarget<int | null>;
    stdDev(): Assertion$WithPathAndTarget<int | null>;
    toString(): string;
  } // end Assertion$WithPathAndTimeMetric
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Assertion /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.commons.stats.assertion.Assertion*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end Assertion
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Body$WithBytes /* extends Body implements java.util.function.Function<any, any>*/ {
    andThen<R, T, V>(arg0: Func<R, V>): Func<T, V>;
    apply(arg0: Session): bytearray;
    asScala(): any; /*io.gatling.core.body.Body*/
    compose<R, T, V>(arg0: Func<V, T>): Func<V, R>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end Body$WithBytes
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Body$WithString /* extends Body implements java.util.function.Function<any, any>*/ {
    andThen<R, T, V>(arg0: Func<R, V>): Func<T, V>;
    apply(arg0: Session): string;
    asScala(): any; /*io.gatling.core.body.Body*/
    compose<R, T, V>(arg0: Func<V, T>): Func<V, R>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end Body$WithString
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Body /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.core.body.Body*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end Body
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class ChainBuilder /* extends StructureBuilder<any, any> implements io.gatling.javaapi.core.exec.Executable*/ {
    readonly wrapped: any; /*W*/
    asLongAs<T>(arg0: Func<Session, boolean | null>): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs<T>(arg0: Func<Session, boolean | null>, arg1: boolean): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs<T>(arg0: Func<Session, boolean | null>, arg1: string): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs<T>(arg0: string): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs<T>(arg0: string, arg1: boolean): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs<T>(arg0: string, arg1: string): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs<T>(arg0: string, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: long
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(arg0: string, arg1: java.time.Duration): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: java.time.Duration,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: java.time.Duration,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: java.time.Duration,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(arg0: string, arg1: long): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(arg0: string, arg1: long, arg2: boolean): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(arg0: string, arg1: long, arg2: string): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: long,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(arg0: string, arg1: string): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(arg0: string, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(arg0: string, arg1: string, arg2: string): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: string,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    crashLoadGenerator<T>(arg0: Func<Session, string>): T;
    crashLoadGenerator<T>(arg0: string): T;
    crashLoadGeneratorIf<T>(arg0: Func<Session, string>, arg1: Func<Session, boolean | null>): T;
    crashLoadGeneratorIf<T>(arg0: Func<Session, string>, arg1: string): T;
    crashLoadGeneratorIf<T>(arg0: string, arg1: Func<Session, boolean | null>): T;
    crashLoadGeneratorIf<T>(arg0: string, arg1: string): T;
    doIf<T>(arg0: Func<Session, boolean | null>): io.gatling.javaapi.core.condition.DoIf$Then<T>;
    doIf<T>(arg0: string): io.gatling.javaapi.core.condition.DoIf$Then<T>;
    doIfEquals<T>(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals<T>(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: any /*java.lang.Object*/
    ): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals<T>(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: string
    ): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals<T>(
      arg0: string,
      arg1: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals<T>(arg0: string, arg1: any /*java.lang.Object*/): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals<T>(arg0: string, arg1: string): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEqualsOrElse<T>(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse<T>(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: any /*java.lang.Object*/
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse<T>(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: string
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse<T>(
      arg0: string,
      arg1: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse<T>(
      arg0: string,
      arg1: any /*java.lang.Object*/
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse<T>(arg0: string, arg1: string): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfOrElse<T>(arg0: Func<Session, boolean | null>): io.gatling.javaapi.core.condition.DoIfOrElse$Then<T>;
    doIfOrElse<T>(arg0: string): io.gatling.javaapi.core.condition.DoIfOrElse$Then<T>;
    doSwitch<T>(arg0: Func<Session, any /*java.lang.Object*/>): io.gatling.javaapi.core.condition.DoSwitch$On<T>;
    doSwitch<T>(arg0: string): io.gatling.javaapi.core.condition.DoSwitch$On<T>;
    doSwitchOrElse<T>(
      arg0: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoSwitchOrElse$On<T>;
    doSwitchOrElse<T>(arg0: string): io.gatling.javaapi.core.condition.DoSwitchOrElse$On<T>;
    doWhile<T>(arg0: Func<Session, boolean | null>): io.gatling.javaapi.core.loop.DoWhile$On<T>;
    doWhile<T>(arg0: Func<Session, boolean | null>, arg1: string): io.gatling.javaapi.core.loop.DoWhile$On<T>;
    doWhile<T>(arg0: string): io.gatling.javaapi.core.loop.DoWhile$On<T>;
    doWhile<T>(arg0: string, arg1: string): io.gatling.javaapi.core.loop.DoWhile$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: Func<Session, boolean | null>, arg1: long): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: string, arg1: java.time.Duration): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: java.time.Duration,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: java.time.Duration,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: java.time.Duration,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: string, arg1: long): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: string, arg1: long, arg2: boolean): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: string, arg1: long, arg2: string): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: long,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: string, arg1: string): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: string, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: string, arg1: string, arg2: string): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: string,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    during<T>(arg0: Func<Session, java.time.Duration>): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: Func<Session, java.time.Duration>, arg1: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: Func<Session, java.time.Duration>, arg1: string): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(
      arg0: Func<Session, java.time.Duration>,
      arg1: string,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: java.time.Duration): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: java.time.Duration, arg1: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: java.time.Duration, arg1: string): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: java.time.Duration, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: long): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: long, arg1: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: long, arg1: string): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: long, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: string): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: string, arg1: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: string, arg1: string): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: string, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    exec<T>(arg0: Func<Session, Session>): T;
    exec<T>(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    exec<T>(arg0: java.util.List<ChainBuilder>): T;
    exitBlockOnFail<T>(): io.gatling.javaapi.core.error.Errors$ExitBlockOnFail<T>;
    exitHere<T>(): T;
    exitHereIf<T>(arg0: Func<Session, boolean | null>): T;
    exitHereIf<T>(arg0: string): T;
    exitHereIfFailed<T>(): T;
    feed<T>(arg0: FeederBuilder<any /*java.lang.Object*/>): T;
    feed<T>(arg0: FeederBuilder<any /*java.lang.Object*/>, arg1: Func<Session, int | null>): T;
    feed<T>(arg0: FeederBuilder<any /*java.lang.Object*/>, arg1: int): T;
    feed<T>(arg0: FeederBuilder<any /*java.lang.Object*/>, arg1: string): T;
    feed<T>(arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>): T;
    feed<T>(
      arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>,
      arg1: Func<Session, int | null>
    ): T;
    feed<T>(arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>, arg1: int): T;
    feed<T>(arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>, arg1: string): T;
    feed<T>(arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>): T;
    feed<T>(
      arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>,
      arg1: Func<Session, int | null>
    ): T;
    feed<T>(arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>, arg1: int): T;
    feed<T>(arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>, arg1: string): T;
    foreach<T>(
      arg0: Func<Session, java.util.List<any /*java.lang.Object*/>>,
      arg1: string
    ): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach<T>(
      arg0: Func<Session, java.util.List<any /*java.lang.Object*/>>,
      arg1: string,
      arg2: string
    ): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach<T>(
      arg0: java.util.List<any /*java.lang.Object*/>,
      arg1: string
    ): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach<T>(
      arg0: java.util.List<any /*java.lang.Object*/>,
      arg1: string,
      arg2: string
    ): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach<T>(arg0: string, arg1: string): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach<T>(arg0: string, arg1: string, arg2: string): io.gatling.javaapi.core.loop.ForEach$On<T>;
    forever<T>(): io.gatling.javaapi.core.loop.Forever$On<T>;
    forever<T>(arg0: string): io.gatling.javaapi.core.loop.Forever$On<T>;
    group<T>(arg0: Func<Session, string>): io.gatling.javaapi.core.group.Groups$On<T>;
    group<T>(arg0: string): io.gatling.javaapi.core.group.Groups$On<T>;
    pace<T>(arg0: Func<Session, java.time.Duration>): T;
    pace<T>(arg0: Func<Session, java.time.Duration>, arg1: Func<Session, java.time.Duration>): T;
    pace<T>(arg0: Func<Session, java.time.Duration>, arg1: Func<Session, java.time.Duration>, arg2: string): T;
    pace<T>(arg0: Func<Session, java.time.Duration>, arg1: string): T;
    pace<T>(arg0: java.time.Duration): T;
    pace<T>(arg0: java.time.Duration, arg1: java.time.Duration): T;
    pace<T>(arg0: java.time.Duration, arg1: java.time.Duration, arg2: string): T;
    pace<T>(arg0: java.time.Duration, arg1: string): T;
    pace<T>(arg0: long): T;
    pace<T>(arg0: long, arg1: long): T;
    pace<T>(arg0: long, arg1: long, arg2: string): T;
    pace<T>(arg0: long, arg1: string): T;
    pace<T>(arg0: string): T;
    pace<T>(arg0: string, arg1: string): T;
    pace<T>(arg0: string, arg1: string, arg2: string): T;
    pause<T>(arg0: Func<Session, java.time.Duration>): T;
    pause<T>(arg0: Func<Session, java.time.Duration>, arg1: Func<Session, java.time.Duration>): T;
    pause<T>(arg0: Func<Session, java.time.Duration>, arg1: Func<Session, java.time.Duration>, arg2: PauseType): T;
    pause<T>(arg0: Func<Session, java.time.Duration>, arg1: PauseType): T;
    pause<T>(arg0: java.time.Duration): T;
    pause<T>(arg0: java.time.Duration, arg1: PauseType): T;
    pause<T>(arg0: java.time.Duration, arg1: java.time.Duration): T;
    pause<T>(arg0: java.time.Duration, arg1: java.time.Duration, arg2: PauseType): T;
    pause<T>(arg0: long): T;
    pause<T>(arg0: long, arg1: PauseType): T;
    pause<T>(arg0: long, arg1: long): T;
    pause<T>(arg0: long, arg1: long, arg2: PauseType): T;
    pause<T>(arg0: string): T;
    pause<T>(arg0: string, arg1: PauseType): T;
    pause<T>(arg0: string, arg1: string): T;
    pause<T>(arg0: string, arg1: string, arg2: PauseType): T;
    randomSwitch<T>(): io.gatling.javaapi.core.condition.RandomSwitch$On<T>;
    randomSwitchOrElse<T>(): io.gatling.javaapi.core.condition.RandomSwitchOrElse$On<T>;
    rendezVous<T>(arg0: int): T;
    rendezVous<T>(arg0: int, arg1: java.time.Duration): T;
    rendezVous<T>(arg0: int, arg1: long): T;
    repeat<T>(arg0: Func<Session, int | null>): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat<T>(arg0: Func<Session, int | null>, arg1: string): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat<T>(arg0: int): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat<T>(arg0: int, arg1: string): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat<T>(arg0: string): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat<T>(arg0: string, arg1: string): io.gatling.javaapi.core.loop.Repeat$On<T>;
    roundRobinSwitch<T>(): io.gatling.javaapi.core.condition.RoundRobinSwitch$On<T>;
    setInSession<T>(arg0: Func<Session, any /*java.lang.Object*/>, arg1: string): T;
    setInSession<T>(arg0: string, arg1: string): T;
    stopLoadGenerator<T>(arg0: Func<Session, string>): T;
    stopLoadGenerator<T>(arg0: string): T;
    stopLoadGeneratorIf<T>(arg0: Func<Session, string>, arg1: Func<Session, boolean | null>): T;
    stopLoadGeneratorIf<T>(arg0: Func<Session, string>, arg1: string): T;
    stopLoadGeneratorIf<T>(arg0: string, arg1: Func<Session, boolean | null>): T;
    stopLoadGeneratorIf<T>(arg0: string, arg1: string): T;
    toChainBuilder(): ChainBuilder;
    toString(): string;
    tryMax<T>(arg0: Func<Session, int | null>): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax<T>(arg0: Func<Session, int | null>, arg1: string): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax<T>(arg0: int): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax<T>(arg0: int, arg1: string): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax<T>(arg0: string): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax<T>(arg0: string, arg1: string): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    uniformRandomSwitch<T>(): io.gatling.javaapi.core.condition.UniformRandomSwitch$On<T>;
  } // end ChainBuilder
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Choice$WithKey$Then /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(
      arg0: io.gatling.javaapi.core.exec.Executable,
      ...arg1: io.gatling.javaapi.core.exec.Executable[]
    ): Choice$WithKey;
    toString(): string;
  } // end Choice$WithKey$Then
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Choice$WithKey /* extends java.lang.Object*/ {
    readonly chain: ChainBuilder;
    readonly key: any; /*java.lang.Object*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end Choice$WithKey
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Choice$WithWeight$Then /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(
      arg0: io.gatling.javaapi.core.exec.Executable,
      ...arg1: io.gatling.javaapi.core.exec.Executable[]
    ): Choice$WithWeight;
    toString(): string;
  } // end Choice$WithWeight$Then
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Choice$WithWeight /* extends java.lang.Object*/ {
    readonly chain: ChainBuilder;
    readonly weight: double;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end Choice$WithWeight
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Choice /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end Choice
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class ClosedInjectionStep$Composite /* extends ClosedInjectionStep*/ {
    asScala(): any; /*io.gatling.core.controller.inject.closed.ClosedInjectionStep*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    separatedByRampsLasting(arg0: java.time.Duration): ClosedInjectionStep$Composite;
    separatedByRampsLasting(arg0: long): ClosedInjectionStep$Composite;
    startingFrom(arg0: int): ClosedInjectionStep$Composite;
    toString(): string;
  } // end ClosedInjectionStep$Composite
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class ClosedInjectionStep$Constant /* extends java.lang.Object*/ {
    during(arg0: java.time.Duration): ClosedInjectionStep;
    during(arg0: long): ClosedInjectionStep;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end ClosedInjectionStep$Constant
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class ClosedInjectionStep$Ramp /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    to(arg0: int): ClosedInjectionStep$RampTo;
    toString(): string;
  } // end ClosedInjectionStep$Ramp
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class ClosedInjectionStep$RampTo /* extends java.lang.Object*/ {
    during(arg0: java.time.Duration): ClosedInjectionStep;
    during(arg0: long): ClosedInjectionStep;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end ClosedInjectionStep$RampTo
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class ClosedInjectionStep$Stairs /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    times(arg0: int): ClosedInjectionStep$StairsWithTime;
    toString(): string;
  } // end ClosedInjectionStep$Stairs
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class ClosedInjectionStep$StairsWithTime /* extends java.lang.Object*/ {
    eachLevelLasting(arg0: java.time.Duration): ClosedInjectionStep$Composite;
    eachLevelLasting(arg0: long): ClosedInjectionStep$Composite;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end ClosedInjectionStep$StairsWithTime
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class ClosedInjectionStep /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.core.controller.inject.closed.ClosedInjectionStep*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end ClosedInjectionStep
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class CoreDsl /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end CoreDsl
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class CounterBuilder /* extends java.lang.Object implements ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    perUser(): PerUserCounterBuilder;
    shard(): CounterBuilder;
    startingAt(arg0: int): CounterBuilder;
    toChainBuilder(): ChainBuilder;
    toString(): string;
    upTo(arg0: int): CounterBuilder;
    withIncrement(arg0: int): CounterBuilder;
    wrapAround(): CounterBuilder;
  } // end CounterBuilder
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class DummyBuilder /* extends java.lang.Object implements ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toChainBuilder(): ChainBuilder;
    toString(): string;
    withSessionUpdate(arg0: Func<Session, Session>): DummyBuilder;
    withSuccess(arg0: Func<Session, boolean | null>): DummyBuilder;
    withSuccess(arg0: boolean): DummyBuilder;
    withSuccess(arg0: string): DummyBuilder;
  } // end DummyBuilder
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Filter$AllowList /* extends Filter<any>*/ {
    asScala<W>(): W;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end Filter$AllowList
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Filter$DenyList /* extends Filter<any>*/ {
    asScala<W>(): W;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end Filter$DenyList
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Filter<W> /* extends java.lang.Object*/ {
    asScala(): W;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end Filter
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class OpenInjectionStep$ConstantRate$ConstantRateOpenInjectionStep /* extends OpenInjectionStep*/ {
    asScala(): any; /*io.gatling.core.controller.inject.open.OpenInjectionStep*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    randomized(): OpenInjectionStep;
    toString(): string;
  } // end OpenInjectionStep$ConstantRate$ConstantRateOpenInjectionStep
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class OpenInjectionStep$ConstantRate /* extends java.lang.Object*/ {
    during(arg0: java.time.Duration): OpenInjectionStep$ConstantRate$ConstantRateOpenInjectionStep;
    during(arg0: long): OpenInjectionStep$ConstantRate$ConstantRateOpenInjectionStep;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end OpenInjectionStep$ConstantRate
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class OpenInjectionStep$Ramp /* extends java.lang.Object*/ {
    during(arg0: java.time.Duration): OpenInjectionStep;
    during(arg0: long): OpenInjectionStep;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end OpenInjectionStep$Ramp
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class OpenInjectionStep$RampRate$During /* extends java.lang.Object*/ {
    during(arg0: java.time.Duration): OpenInjectionStep$RampRate$RampRateOpenInjectionStep;
    during(arg0: long): OpenInjectionStep$RampRate$RampRateOpenInjectionStep;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end OpenInjectionStep$RampRate$During
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class OpenInjectionStep$RampRate$RampRateOpenInjectionStep /* extends OpenInjectionStep*/ {
    asScala(): any; /*io.gatling.core.controller.inject.open.OpenInjectionStep*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    randomized(): OpenInjectionStep;
    toString(): string;
  } // end OpenInjectionStep$RampRate$RampRateOpenInjectionStep
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class OpenInjectionStep$RampRate /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    to(arg0: double): OpenInjectionStep$RampRate$During;
    toString(): string;
  } // end OpenInjectionStep$RampRate
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class OpenInjectionStep$Stairs$Composite /* extends OpenInjectionStep*/ {
    asScala(): any; /*io.gatling.core.controller.inject.open.OpenInjectionStep*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    separatedByRampsLasting(arg0: java.time.Duration): OpenInjectionStep$Stairs$Composite;
    separatedByRampsLasting(arg0: long): OpenInjectionStep$Stairs$Composite;
    startingFrom(arg0: double): OpenInjectionStep$Stairs$Composite;
    toString(): string;
  } // end OpenInjectionStep$Stairs$Composite
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class OpenInjectionStep$Stairs$Times /* extends java.lang.Object*/ {
    eachLevelLasting(arg0: java.time.Duration): OpenInjectionStep$Stairs$Composite;
    eachLevelLasting(arg0: long): OpenInjectionStep$Stairs$Composite;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end OpenInjectionStep$Stairs$Times
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class OpenInjectionStep$Stairs /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    times(arg0: int): OpenInjectionStep$Stairs$Times;
    toString(): string;
  } // end OpenInjectionStep$Stairs
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class OpenInjectionStep$StressPeak /* extends java.lang.Object*/ {
    during(arg0: java.time.Duration): OpenInjectionStep;
    during(arg0: long): OpenInjectionStep;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end OpenInjectionStep$StressPeak
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class OpenInjectionStep /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.core.controller.inject.open.OpenInjectionStep*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end OpenInjectionStep
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class PauseType$Custom /* extends PauseType*/ {
    asScala(): any; /*io.gatling.core.pause.PauseType*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end PauseType$Custom
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class PauseType$NormalWithPercentageDuration /* extends PauseType*/ {
    asScala(): any; /*io.gatling.core.pause.PauseType*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end PauseType$NormalWithPercentageDuration
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class PauseType$NormalWithStdDevDuration /* extends PauseType*/ {
    asScala(): any; /*io.gatling.core.pause.PauseType*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end PauseType$NormalWithStdDevDuration
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class PauseType$UniformDuration /* extends PauseType*/ {
    asScala(): any; /*io.gatling.core.pause.PauseType*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end PauseType$UniformDuration
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class PauseType$UniformPercentage /* extends PauseType*/ {
    asScala(): any; /*io.gatling.core.pause.PauseType*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end PauseType$UniformPercentage
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class PauseType /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.core.pause.PauseType*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end PauseType
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class PerUserCounterBuilder /* extends java.lang.Object implements ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    startingAt(arg0: Func<Session, int | null>): PerUserCounterBuilder;
    startingAt(arg0: int): PerUserCounterBuilder;
    startingAt(arg0: string): PerUserCounterBuilder;
    toChainBuilder(): ChainBuilder;
    toString(): string;
    upTo(arg0: Func<Session, int | null>): PerUserCounterBuilder;
    upTo(arg0: int): PerUserCounterBuilder;
    upTo(arg0: string): PerUserCounterBuilder;
    withIncrement(arg0: Func<Session, int | null>): PerUserCounterBuilder;
    withIncrement(arg0: int): PerUserCounterBuilder;
    withIncrement(arg0: string): PerUserCounterBuilder;
    wrapAround(): PerUserCounterBuilder;
  } // end PerUserCounterBuilder
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class PopulationBuilder /* extends java.lang.Object*/ {
    andThen(...arg0: PopulationBuilder[]): PopulationBuilder;
    andThen(arg0: java.util.List<PopulationBuilder>): PopulationBuilder;
    asScala(): any; /*io.gatling.core.structure.PopulationBuilder*/
    constantPauses(): PopulationBuilder;
    customPauses(arg0: Func<Session, long | null>): PopulationBuilder;
    disablePauses(): PopulationBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    exponentialPauses(): PopulationBuilder;
    noShard(): PopulationBuilder;
    pauses(arg0: PauseType): PopulationBuilder;
    protocols(...arg0: ProtocolBuilder[]): PopulationBuilder;
    protocols(arg0: java.util.List<ProtocolBuilder>): PopulationBuilder;
    throttle(...arg0: ThrottleStep[]): PopulationBuilder;
    throttle(arg0: java.util.List<ThrottleStep>): PopulationBuilder;
    toString(): string;
    uniformPauses(arg0: double): PopulationBuilder;
    uniformPauses(arg0: java.time.Duration): PopulationBuilder;
  } // end PopulationBuilder
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class ScenarioBuilder /* extends StructureBuilder<any, any>*/ {
    readonly wrapped: any; /*W*/
    asLongAs<T>(arg0: Func<Session, boolean | null>): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs<T>(arg0: Func<Session, boolean | null>, arg1: boolean): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs<T>(arg0: Func<Session, boolean | null>, arg1: string): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs<T>(arg0: string): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs<T>(arg0: string, arg1: boolean): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs<T>(arg0: string, arg1: string): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs<T>(arg0: string, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: long
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(arg0: string, arg1: java.time.Duration): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: java.time.Duration,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: java.time.Duration,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: java.time.Duration,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(arg0: string, arg1: long): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(arg0: string, arg1: long, arg2: boolean): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(arg0: string, arg1: long, arg2: string): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: long,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(arg0: string, arg1: string): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(arg0: string, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(arg0: string, arg1: string, arg2: string): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring<T>(
      arg0: string,
      arg1: string,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    crashLoadGenerator<T>(arg0: Func<Session, string>): T;
    crashLoadGenerator<T>(arg0: string): T;
    crashLoadGeneratorIf<T>(arg0: Func<Session, string>, arg1: Func<Session, boolean | null>): T;
    crashLoadGeneratorIf<T>(arg0: Func<Session, string>, arg1: string): T;
    crashLoadGeneratorIf<T>(arg0: string, arg1: Func<Session, boolean | null>): T;
    crashLoadGeneratorIf<T>(arg0: string, arg1: string): T;
    doIf<T>(arg0: Func<Session, boolean | null>): io.gatling.javaapi.core.condition.DoIf$Then<T>;
    doIf<T>(arg0: string): io.gatling.javaapi.core.condition.DoIf$Then<T>;
    doIfEquals<T>(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals<T>(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: any /*java.lang.Object*/
    ): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals<T>(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: string
    ): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals<T>(
      arg0: string,
      arg1: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals<T>(arg0: string, arg1: any /*java.lang.Object*/): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals<T>(arg0: string, arg1: string): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEqualsOrElse<T>(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse<T>(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: any /*java.lang.Object*/
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse<T>(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: string
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse<T>(
      arg0: string,
      arg1: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse<T>(
      arg0: string,
      arg1: any /*java.lang.Object*/
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse<T>(arg0: string, arg1: string): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfOrElse<T>(arg0: Func<Session, boolean | null>): io.gatling.javaapi.core.condition.DoIfOrElse$Then<T>;
    doIfOrElse<T>(arg0: string): io.gatling.javaapi.core.condition.DoIfOrElse$Then<T>;
    doSwitch<T>(arg0: Func<Session, any /*java.lang.Object*/>): io.gatling.javaapi.core.condition.DoSwitch$On<T>;
    doSwitch<T>(arg0: string): io.gatling.javaapi.core.condition.DoSwitch$On<T>;
    doSwitchOrElse<T>(
      arg0: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoSwitchOrElse$On<T>;
    doSwitchOrElse<T>(arg0: string): io.gatling.javaapi.core.condition.DoSwitchOrElse$On<T>;
    doWhile<T>(arg0: Func<Session, boolean | null>): io.gatling.javaapi.core.loop.DoWhile$On<T>;
    doWhile<T>(arg0: Func<Session, boolean | null>, arg1: string): io.gatling.javaapi.core.loop.DoWhile$On<T>;
    doWhile<T>(arg0: string): io.gatling.javaapi.core.loop.DoWhile$On<T>;
    doWhile<T>(arg0: string, arg1: string): io.gatling.javaapi.core.loop.DoWhile$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: Func<Session, boolean | null>, arg1: long): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: string, arg1: java.time.Duration): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: java.time.Duration,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: java.time.Duration,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: java.time.Duration,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: string, arg1: long): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: string, arg1: long, arg2: boolean): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: string, arg1: long, arg2: string): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: long,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: string, arg1: string): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: string, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(arg0: string, arg1: string, arg2: string): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring<T>(
      arg0: string,
      arg1: string,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    during<T>(arg0: Func<Session, java.time.Duration>): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: Func<Session, java.time.Duration>, arg1: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: Func<Session, java.time.Duration>, arg1: string): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(
      arg0: Func<Session, java.time.Duration>,
      arg1: string,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: java.time.Duration): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: java.time.Duration, arg1: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: java.time.Duration, arg1: string): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: java.time.Duration, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: long): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: long, arg1: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: long, arg1: string): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: long, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: string): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: string, arg1: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: string, arg1: string): io.gatling.javaapi.core.loop.During$On<T>;
    during<T>(arg0: string, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    exec<T>(arg0: Func<Session, Session>): T;
    exec<T>(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    exec<T>(arg0: java.util.List<ChainBuilder>): T;
    exitBlockOnFail<T>(): io.gatling.javaapi.core.error.Errors$ExitBlockOnFail<T>;
    exitHere<T>(): T;
    exitHereIf<T>(arg0: Func<Session, boolean | null>): T;
    exitHereIf<T>(arg0: string): T;
    exitHereIfFailed<T>(): T;
    feed<T>(arg0: FeederBuilder<any /*java.lang.Object*/>): T;
    feed<T>(arg0: FeederBuilder<any /*java.lang.Object*/>, arg1: Func<Session, int | null>): T;
    feed<T>(arg0: FeederBuilder<any /*java.lang.Object*/>, arg1: int): T;
    feed<T>(arg0: FeederBuilder<any /*java.lang.Object*/>, arg1: string): T;
    feed<T>(arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>): T;
    feed<T>(
      arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>,
      arg1: Func<Session, int | null>
    ): T;
    feed<T>(arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>, arg1: int): T;
    feed<T>(arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>, arg1: string): T;
    feed<T>(arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>): T;
    feed<T>(
      arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>,
      arg1: Func<Session, int | null>
    ): T;
    feed<T>(arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>, arg1: int): T;
    feed<T>(arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>, arg1: string): T;
    foreach<T>(
      arg0: Func<Session, java.util.List<any /*java.lang.Object*/>>,
      arg1: string
    ): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach<T>(
      arg0: Func<Session, java.util.List<any /*java.lang.Object*/>>,
      arg1: string,
      arg2: string
    ): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach<T>(
      arg0: java.util.List<any /*java.lang.Object*/>,
      arg1: string
    ): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach<T>(
      arg0: java.util.List<any /*java.lang.Object*/>,
      arg1: string,
      arg2: string
    ): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach<T>(arg0: string, arg1: string): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach<T>(arg0: string, arg1: string, arg2: string): io.gatling.javaapi.core.loop.ForEach$On<T>;
    forever<T>(): io.gatling.javaapi.core.loop.Forever$On<T>;
    forever<T>(arg0: string): io.gatling.javaapi.core.loop.Forever$On<T>;
    group<T>(arg0: Func<Session, string>): io.gatling.javaapi.core.group.Groups$On<T>;
    group<T>(arg0: string): io.gatling.javaapi.core.group.Groups$On<T>;
    injectClosed(...arg0: ClosedInjectionStep[]): PopulationBuilder;
    injectClosed(arg0: java.util.List<ClosedInjectionStep>): PopulationBuilder;
    injectOpen(...arg0: OpenInjectionStep[]): PopulationBuilder;
    injectOpen(arg0: java.util.List<OpenInjectionStep>): PopulationBuilder;
    pace<T>(arg0: Func<Session, java.time.Duration>): T;
    pace<T>(arg0: Func<Session, java.time.Duration>, arg1: Func<Session, java.time.Duration>): T;
    pace<T>(arg0: Func<Session, java.time.Duration>, arg1: Func<Session, java.time.Duration>, arg2: string): T;
    pace<T>(arg0: Func<Session, java.time.Duration>, arg1: string): T;
    pace<T>(arg0: java.time.Duration): T;
    pace<T>(arg0: java.time.Duration, arg1: java.time.Duration): T;
    pace<T>(arg0: java.time.Duration, arg1: java.time.Duration, arg2: string): T;
    pace<T>(arg0: java.time.Duration, arg1: string): T;
    pace<T>(arg0: long): T;
    pace<T>(arg0: long, arg1: long): T;
    pace<T>(arg0: long, arg1: long, arg2: string): T;
    pace<T>(arg0: long, arg1: string): T;
    pace<T>(arg0: string): T;
    pace<T>(arg0: string, arg1: string): T;
    pace<T>(arg0: string, arg1: string, arg2: string): T;
    pause<T>(arg0: Func<Session, java.time.Duration>): T;
    pause<T>(arg0: Func<Session, java.time.Duration>, arg1: Func<Session, java.time.Duration>): T;
    pause<T>(arg0: Func<Session, java.time.Duration>, arg1: Func<Session, java.time.Duration>, arg2: PauseType): T;
    pause<T>(arg0: Func<Session, java.time.Duration>, arg1: PauseType): T;
    pause<T>(arg0: java.time.Duration): T;
    pause<T>(arg0: java.time.Duration, arg1: PauseType): T;
    pause<T>(arg0: java.time.Duration, arg1: java.time.Duration): T;
    pause<T>(arg0: java.time.Duration, arg1: java.time.Duration, arg2: PauseType): T;
    pause<T>(arg0: long): T;
    pause<T>(arg0: long, arg1: PauseType): T;
    pause<T>(arg0: long, arg1: long): T;
    pause<T>(arg0: long, arg1: long, arg2: PauseType): T;
    pause<T>(arg0: string): T;
    pause<T>(arg0: string, arg1: PauseType): T;
    pause<T>(arg0: string, arg1: string): T;
    pause<T>(arg0: string, arg1: string, arg2: PauseType): T;
    randomSwitch<T>(): io.gatling.javaapi.core.condition.RandomSwitch$On<T>;
    randomSwitchOrElse<T>(): io.gatling.javaapi.core.condition.RandomSwitchOrElse$On<T>;
    rendezVous<T>(arg0: int): T;
    rendezVous<T>(arg0: int, arg1: java.time.Duration): T;
    rendezVous<T>(arg0: int, arg1: long): T;
    repeat<T>(arg0: Func<Session, int | null>): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat<T>(arg0: Func<Session, int | null>, arg1: string): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat<T>(arg0: int): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat<T>(arg0: int, arg1: string): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat<T>(arg0: string): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat<T>(arg0: string, arg1: string): io.gatling.javaapi.core.loop.Repeat$On<T>;
    roundRobinSwitch<T>(): io.gatling.javaapi.core.condition.RoundRobinSwitch$On<T>;
    setInSession<T>(arg0: Func<Session, any /*java.lang.Object*/>, arg1: string): T;
    setInSession<T>(arg0: string, arg1: string): T;
    stopLoadGenerator<T>(arg0: Func<Session, string>): T;
    stopLoadGenerator<T>(arg0: string): T;
    stopLoadGeneratorIf<T>(arg0: Func<Session, string>, arg1: Func<Session, boolean | null>): T;
    stopLoadGeneratorIf<T>(arg0: Func<Session, string>, arg1: string): T;
    stopLoadGeneratorIf<T>(arg0: string, arg1: Func<Session, boolean | null>): T;
    stopLoadGeneratorIf<T>(arg0: string, arg1: string): T;
    toString(): string;
    tryMax<T>(arg0: Func<Session, int | null>): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax<T>(arg0: Func<Session, int | null>, arg1: string): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax<T>(arg0: int): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax<T>(arg0: int, arg1: string): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax<T>(arg0: string): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax<T>(arg0: string, arg1: string): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    uniformRandomSwitch<T>(): io.gatling.javaapi.core.condition.UniformRandomSwitch$On<T>;
  } // end ScenarioBuilder
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Session /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.core.session.Session*/
    contains(arg0: string): boolean;
    equals(arg0: any /*java.lang.Object*/): boolean;
    get<T>(arg0: string): T;
    getBoolean(arg0: string): boolean;
    getBooleanWrapper(arg0: string): boolean | null;
    getDouble(arg0: string): double;
    getDoubleWrapper(arg0: string): double | null;
    getInt(arg0: string): int;
    getIntegerWrapper(arg0: string): int | null;
    getList<T>(arg0: string): java.util.List<T>;
    getLong(arg0: string): long;
    getLongWrapper(arg0: string): long | null;
    getMap<T>(arg0: string): java.util.Map<string, T>;
    getSet<T>(arg0: string): java.util.Set<T>;
    getString(arg0: string): string;
    groups(): java.util.List<string>;
    isFailed(): boolean;
    isGroupFailed(): boolean;
    markAllGroupsAsFailed(): Session;
    markAllGroupsAsSucceeded(): Session;
    markAsFailed(): Session;
    markAsSucceeded(): Session;
    markGroupAsFailed(): Session;
    markGroupAsFailedByName(arg0: string): Session;
    markGroupAsSucceeded(): Session;
    markGroupAsSucceededByName(arg0: string): Session;
    remove(arg0: string): Session;
    removeAll(...arg0: string[]): Session;
    reset(): Session;
    scenario(): string;
    set(arg0: string, arg1: any /*java.lang.Object*/): Session;
    setAll(arg0: java.util.Map<string, any /*java.lang.Object*/>): Session;
    toString(): string;
    userId(): long;
  } // end Session
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class SharedQueueBuilder /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    peek(arg0: string): ActionBuilder;
    poll(arg0: string): ActionBuilder;
    put(arg0: Func<Session, any /*java.lang.Object*/>): ActionBuilder;
    put(arg0: any /*java.lang.Object*/): ActionBuilder;
    put(arg0: string): ActionBuilder;
    size(arg0: string): ActionBuilder;
    take(arg0: string): SharedQueueTakeBuilder;
    toString(): string;
  } // end SharedQueueBuilder
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class SharedQueueTakeBuilder /* extends java.lang.Object implements ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    timeout(arg0: int): SharedQueueTakeBuilder;
    timeout(arg0: java.time.Duration): SharedQueueTakeBuilder;
    toChainBuilder(): ChainBuilder;
    toString(): string;
  } // end SharedQueueTakeBuilder
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Simulation$SetUp /* extends java.lang.Object*/ {
    assertions(...arg0: Assertion[]): Simulation$SetUp;
    assertions(arg0: java.util.List<Assertion>): Simulation$SetUp;
    constantPauses(): Simulation$SetUp;
    customPauses(arg0: Func<Session, long | null>): Simulation$SetUp;
    disablePauses(): Simulation$SetUp;
    equals(arg0: any /*java.lang.Object*/): boolean;
    exponentialPauses(): Simulation$SetUp;
    maxDuration(arg0: java.time.Duration): Simulation$SetUp;
    maxDuration(arg0: long): Simulation$SetUp;
    normalPausesWithPercentageDuration(arg0: double): Simulation$SetUp;
    normalPausesWithStdDevDuration(arg0: java.time.Duration): Simulation$SetUp;
    pauses(arg0: PauseType): Simulation$SetUp;
    protocols(...arg0: ProtocolBuilder[]): Simulation$SetUp;
    protocols(arg0: java.util.List<ProtocolBuilder>): Simulation$SetUp;
    slos(...arg0: Slo[]): Simulation$SetUp;
    slos(arg0: java.util.List<Slo>): Simulation$SetUp;
    throttle(...arg0: ThrottleStep[]): Simulation$SetUp;
    throttle(arg0: java.util.List<ThrottleStep>): Simulation$SetUp;
    toString(): string;
    uniformPauses(arg0: double): Simulation$SetUp;
    uniformPauses(arg0: java.time.Duration): Simulation$SetUp;
  } // end Simulation$SetUp
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Simulation /* extends java.lang.Object*/ {
    after(): void;
    before(): void;
    equals(arg0: any /*java.lang.Object*/): boolean;
    params(arg0: string): any; /*io.gatling.core.scenario.SimulationParams*/
    setUp(...arg0: PopulationBuilder[]): Simulation$SetUp;
    setUp(arg0: java.util.List<PopulationBuilder>): Simulation$SetUp;
    toString(): string;
  } // end Simulation
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Slo$ConditionStep /* extends java.lang.Object*/ {
    between(arg0: double, arg1: double): Slo;
    between(arg0: double, arg1: double, arg2: boolean): Slo;
    equals(arg0: any /*java.lang.Object*/): boolean;
    gt(arg0: double): Slo;
    gte(arg0: double): Slo;
    in(...arg0: double[]): Slo;
    is(arg0: double): Slo;
    lt(arg0: double): Slo;
    lte(arg0: double): Slo;
    shouldBe(arg0: double): Slo;
    toString(): string;
    within(...arg0: double[]): Slo;
  } // end Slo$ConditionStep
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Slo$GroupScope /* extends java.lang.Object*/ {
    activeTime(): Slo$StatStep;
    count(): Slo$ConditionStep;
    duration(): Slo$StatStep;
    equals(arg0: any /*java.lang.Object*/): boolean;
    errorCount(): Slo$ConditionStep;
    errorRatio(): Slo$ConditionStep;
    successCount(): Slo$ConditionStep;
    successRatio(): Slo$ConditionStep;
    throughput(): Slo$ConditionStep;
    toString(): string;
  } // end Slo$GroupScope
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Slo$RequestScope /* extends java.lang.Object*/ {
    count(): Slo$ConditionStep;
    equals(arg0: any /*java.lang.Object*/): boolean;
    errorCount(): Slo$ConditionStep;
    errorRatio(): Slo$ConditionStep;
    responseTime(): Slo$StatStep;
    successCount(): Slo$ConditionStep;
    successRatio(): Slo$ConditionStep;
    throughput(): Slo$ConditionStep;
    toString(): string;
  } // end Slo$RequestScope
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Slo$Scopes /* extends java.lang.Object*/ {
    browserApiCalls(): any; /*io.gatling.javaapi.core.Slo$BrowserApiCallScope*/
    browserSteps(): any; /*io.gatling.javaapi.core.Slo$BrowserStepScope*/
    browserWebVitals(): any; /*io.gatling.javaapi.core.Slo$BrowserWebVitalScope*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    forEachGroup(): Slo$GroupScope;
    forEachRequest(): Slo$RequestScope;
    group(arg0: string, ...arg1: string[]): Slo$GroupScope;
    request(arg0: string, ...arg1: string[]): Slo$RequestScope;
    requests(): Slo$RequestScope;
    toString(): string;
  } // end Slo$Scopes
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Slo$StatStep /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    max(): Slo$ConditionStep;
    mean(): Slo$ConditionStep;
    min(): Slo$ConditionStep;
    percentile(arg0: double): Slo$ConditionStep;
    stdDev(): Slo$ConditionStep;
    toString(): string;
  } // end Slo$StatStep
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class Slo /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.core.slo.Slo*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    inEveryMinute(): Slo;
    inPercentOfMinutes(arg0: double): Slo;
    toString(): string;
  } // end Slo
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class StructureBuilder<
    T,
    W
  > /* extends java.lang.Object implements io.gatling.javaapi.core.exec.Execs<T, W>, io.gatling.javaapi.core.group.Groups<T, W>, io.gatling.javaapi.core.feed.Feeds<T, W>, io.gatling.javaapi.core.pause.Pauses<T, W>, io.gatling.javaapi.core.pause.Paces<T, W>, io.gatling.javaapi.core.pause.RendezVous<T, W>, io.gatling.javaapi.core.loop.Repeat<T, W>, io.gatling.javaapi.core.loop.ForEach<T, W>, io.gatling.javaapi.core.loop.During<T, W>, io.gatling.javaapi.core.loop.Forever<T, W>, io.gatling.javaapi.core.loop.AsLongAs<T, W>, io.gatling.javaapi.core.loop.DoWhile<T, W>, io.gatling.javaapi.core.loop.AsLongAsDuring<T, W>, io.gatling.javaapi.core.loop.DoWhileDuring<T, W>, io.gatling.javaapi.core.condition.DoIf<T, W>, io.gatling.javaapi.core.condition.DoIfOrElse<T, W>, io.gatling.javaapi.core.condition.DoIfEquals<T, W>, io.gatling.javaapi.core.condition.DoIfEqualsOrElse<T, W>, io.gatling.javaapi.core.condition.DoSwitch<T, W>, io.gatling.javaapi.core.condition.DoSwitchOrElse<T, W>, io.gatling.javaapi.core.condition.RandomSwitch<T, W>, io.gatling.javaapi.core.condition.RandomSwitchOrElse<T, W>, io.gatling.javaapi.core.condition.UniformRandomSwitch<T, W>, io.gatling.javaapi.core.condition.RoundRobinSwitch<T, W>, io.gatling.javaapi.core.error.Errors<T, W>*/ {
    readonly wrapped: W;
    asLongAs(arg0: Func<Session, boolean | null>): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs(arg0: Func<Session, boolean | null>, arg1: boolean): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs(arg0: Func<Session, boolean | null>, arg1: string): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs(arg0: string): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs(arg0: string, arg1: boolean): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs(arg0: string, arg1: string): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAs(arg0: string, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.AsLongAs$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: Func<Session, boolean | null>, arg1: long): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: string,
      arg1: Func<Session, java.time.Duration>
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: java.time.Duration): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: string,
      arg1: java.time.Duration,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: string,
      arg1: java.time.Duration,
      arg2: string
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: string,
      arg1: java.time.Duration,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: long): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: long, arg2: boolean): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: long, arg2: string): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: string,
      arg1: long,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: string): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: string, arg2: string): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: string,
      arg1: string,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<T>;
    crashLoadGenerator(arg0: Func<Session, string>): T;
    crashLoadGenerator(arg0: string): T;
    crashLoadGeneratorIf(arg0: Func<Session, string>, arg1: Func<Session, boolean | null>): T;
    crashLoadGeneratorIf(arg0: Func<Session, string>, arg1: string): T;
    crashLoadGeneratorIf(arg0: string, arg1: Func<Session, boolean | null>): T;
    crashLoadGeneratorIf(arg0: string, arg1: string): T;
    doIf(arg0: Func<Session, boolean | null>): io.gatling.javaapi.core.condition.DoIf$Then<T>;
    doIf(arg0: string): io.gatling.javaapi.core.condition.DoIf$Then<T>;
    doIfEquals(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: any /*java.lang.Object*/
    ): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: string
    ): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals(
      arg0: string,
      arg1: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals(arg0: string, arg1: any /*java.lang.Object*/): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEquals(arg0: string, arg1: string): io.gatling.javaapi.core.condition.DoIfEquals$Then<T>;
    doIfEqualsOrElse(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: any /*java.lang.Object*/
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse(
      arg0: Func<Session, any /*java.lang.Object*/>,
      arg1: string
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse(
      arg0: string,
      arg1: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse(
      arg0: string,
      arg1: any /*java.lang.Object*/
    ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse(arg0: string, arg1: string): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<T>;
    doIfOrElse(arg0: Func<Session, boolean | null>): io.gatling.javaapi.core.condition.DoIfOrElse$Then<T>;
    doIfOrElse(arg0: string): io.gatling.javaapi.core.condition.DoIfOrElse$Then<T>;
    doSwitch(arg0: Func<Session, any /*java.lang.Object*/>): io.gatling.javaapi.core.condition.DoSwitch$On<T>;
    doSwitch(arg0: string): io.gatling.javaapi.core.condition.DoSwitch$On<T>;
    doSwitchOrElse(
      arg0: Func<Session, any /*java.lang.Object*/>
    ): io.gatling.javaapi.core.condition.DoSwitchOrElse$On<T>;
    doSwitchOrElse(arg0: string): io.gatling.javaapi.core.condition.DoSwitchOrElse$On<T>;
    doWhile(arg0: Func<Session, boolean | null>): io.gatling.javaapi.core.loop.DoWhile$On<T>;
    doWhile(arg0: Func<Session, boolean | null>, arg1: string): io.gatling.javaapi.core.loop.DoWhile$On<T>;
    doWhile(arg0: string): io.gatling.javaapi.core.loop.DoWhile$On<T>;
    doWhile(arg0: string, arg1: string): io.gatling.javaapi.core.loop.DoWhile$On<T>;
    doWhileDuring(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<Session, boolean | null>,
      arg1: Func<Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(arg0: Func<Session, boolean | null>, arg1: long): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<Session, boolean | null>,
      arg1: long,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(arg0: Func<Session, boolean | null>, arg1: string): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<Session, boolean | null>,
      arg1: string,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: string,
      arg1: Func<Session, java.time.Duration>
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: string,
      arg1: Func<Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: java.time.Duration): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: string,
      arg1: java.time.Duration,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: string,
      arg1: java.time.Duration,
      arg2: string
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: string,
      arg1: java.time.Duration,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: long): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: long, arg2: boolean): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: long, arg2: string): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: string,
      arg1: long,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: string): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: string, arg2: string): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: string,
      arg1: string,
      arg2: string,
      arg3: boolean
    ): io.gatling.javaapi.core.loop.DoWhileDuring$On<T>;
    during(arg0: Func<Session, java.time.Duration>): io.gatling.javaapi.core.loop.During$On<T>;
    during(arg0: Func<Session, java.time.Duration>, arg1: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during(arg0: Func<Session, java.time.Duration>, arg1: string): io.gatling.javaapi.core.loop.During$On<T>;
    during(
      arg0: Func<Session, java.time.Duration>,
      arg1: string,
      arg2: boolean
    ): io.gatling.javaapi.core.loop.During$On<T>;
    during(arg0: java.time.Duration): io.gatling.javaapi.core.loop.During$On<T>;
    during(arg0: java.time.Duration, arg1: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during(arg0: java.time.Duration, arg1: string): io.gatling.javaapi.core.loop.During$On<T>;
    during(arg0: java.time.Duration, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during(arg0: long): io.gatling.javaapi.core.loop.During$On<T>;
    during(arg0: long, arg1: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during(arg0: long, arg1: string): io.gatling.javaapi.core.loop.During$On<T>;
    during(arg0: long, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during(arg0: string): io.gatling.javaapi.core.loop.During$On<T>;
    during(arg0: string, arg1: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    during(arg0: string, arg1: string): io.gatling.javaapi.core.loop.During$On<T>;
    during(arg0: string, arg1: string, arg2: boolean): io.gatling.javaapi.core.loop.During$On<T>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    exec(arg0: Func<Session, Session>): T;
    exec(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    exec(arg0: java.util.List<ChainBuilder>): T;
    exitBlockOnFail(): io.gatling.javaapi.core.error.Errors$ExitBlockOnFail<T>;
    exitHere(): T;
    exitHereIf(arg0: Func<Session, boolean | null>): T;
    exitHereIf(arg0: string): T;
    exitHereIfFailed(): T;
    feed(arg0: FeederBuilder<any /*java.lang.Object*/>): T;
    feed(arg0: FeederBuilder<any /*java.lang.Object*/>, arg1: Func<Session, int | null>): T;
    feed(arg0: FeederBuilder<any /*java.lang.Object*/>, arg1: int): T;
    feed(arg0: FeederBuilder<any /*java.lang.Object*/>, arg1: string): T;
    feed(arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>): T;
    feed(
      arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>,
      arg1: Func<Session, int | null>
    ): T;
    feed(arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>, arg1: int): T;
    feed(arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>, arg1: string): T;
    feed(arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>): T;
    feed(arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>, arg1: Func<Session, int | null>): T;
    feed(arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>, arg1: int): T;
    feed(arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>, arg1: string): T;
    foreach(
      arg0: Func<Session, java.util.List<any /*java.lang.Object*/>>,
      arg1: string
    ): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach(
      arg0: Func<Session, java.util.List<any /*java.lang.Object*/>>,
      arg1: string,
      arg2: string
    ): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach(arg0: java.util.List<any /*java.lang.Object*/>, arg1: string): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach(
      arg0: java.util.List<any /*java.lang.Object*/>,
      arg1: string,
      arg2: string
    ): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach(arg0: string, arg1: string): io.gatling.javaapi.core.loop.ForEach$On<T>;
    foreach(arg0: string, arg1: string, arg2: string): io.gatling.javaapi.core.loop.ForEach$On<T>;
    forever(): io.gatling.javaapi.core.loop.Forever$On<T>;
    forever(arg0: string): io.gatling.javaapi.core.loop.Forever$On<T>;
    group(arg0: Func<Session, string>): io.gatling.javaapi.core.group.Groups$On<T>;
    group(arg0: string): io.gatling.javaapi.core.group.Groups$On<T>;
    pace(arg0: Func<Session, java.time.Duration>): T;
    pace(arg0: Func<Session, java.time.Duration>, arg1: Func<Session, java.time.Duration>): T;
    pace(arg0: Func<Session, java.time.Duration>, arg1: Func<Session, java.time.Duration>, arg2: string): T;
    pace(arg0: Func<Session, java.time.Duration>, arg1: string): T;
    pace(arg0: java.time.Duration): T;
    pace(arg0: java.time.Duration, arg1: java.time.Duration): T;
    pace(arg0: java.time.Duration, arg1: java.time.Duration, arg2: string): T;
    pace(arg0: java.time.Duration, arg1: string): T;
    pace(arg0: long): T;
    pace(arg0: long, arg1: long): T;
    pace(arg0: long, arg1: long, arg2: string): T;
    pace(arg0: long, arg1: string): T;
    pace(arg0: string): T;
    pace(arg0: string, arg1: string): T;
    pace(arg0: string, arg1: string, arg2: string): T;
    pause(arg0: Func<Session, java.time.Duration>): T;
    pause(arg0: Func<Session, java.time.Duration>, arg1: Func<Session, java.time.Duration>): T;
    pause(arg0: Func<Session, java.time.Duration>, arg1: Func<Session, java.time.Duration>, arg2: PauseType): T;
    pause(arg0: Func<Session, java.time.Duration>, arg1: PauseType): T;
    pause(arg0: java.time.Duration): T;
    pause(arg0: java.time.Duration, arg1: PauseType): T;
    pause(arg0: java.time.Duration, arg1: java.time.Duration): T;
    pause(arg0: java.time.Duration, arg1: java.time.Duration, arg2: PauseType): T;
    pause(arg0: long): T;
    pause(arg0: long, arg1: PauseType): T;
    pause(arg0: long, arg1: long): T;
    pause(arg0: long, arg1: long, arg2: PauseType): T;
    pause(arg0: string): T;
    pause(arg0: string, arg1: PauseType): T;
    pause(arg0: string, arg1: string): T;
    pause(arg0: string, arg1: string, arg2: PauseType): T;
    randomSwitch(): io.gatling.javaapi.core.condition.RandomSwitch$On<T>;
    randomSwitchOrElse(): io.gatling.javaapi.core.condition.RandomSwitchOrElse$On<T>;
    rendezVous(arg0: int): T;
    rendezVous(arg0: int, arg1: java.time.Duration): T;
    rendezVous(arg0: int, arg1: long): T;
    repeat(arg0: Func<Session, int | null>): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat(arg0: Func<Session, int | null>, arg1: string): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat(arg0: int): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat(arg0: int, arg1: string): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat(arg0: string): io.gatling.javaapi.core.loop.Repeat$On<T>;
    repeat(arg0: string, arg1: string): io.gatling.javaapi.core.loop.Repeat$On<T>;
    roundRobinSwitch(): io.gatling.javaapi.core.condition.RoundRobinSwitch$On<T>;
    setInSession(arg0: Func<Session, any /*java.lang.Object*/>, arg1: string): T;
    setInSession(arg0: string, arg1: string): T;
    stopLoadGenerator(arg0: Func<Session, string>): T;
    stopLoadGenerator(arg0: string): T;
    stopLoadGeneratorIf(arg0: Func<Session, string>, arg1: Func<Session, boolean | null>): T;
    stopLoadGeneratorIf(arg0: Func<Session, string>, arg1: string): T;
    stopLoadGeneratorIf(arg0: string, arg1: Func<Session, boolean | null>): T;
    stopLoadGeneratorIf(arg0: string, arg1: string): T;
    toString(): string;
    tryMax(arg0: Func<Session, int | null>): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax(arg0: Func<Session, int | null>, arg1: string): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax(arg0: int): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax(arg0: int, arg1: string): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax(arg0: string): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    tryMax(arg0: string, arg1: string): io.gatling.javaapi.core.error.Errors$TryMax<T>;
    uniformRandomSwitch(): io.gatling.javaapi.core.condition.UniformRandomSwitch$On<T>;
  } // end StructureBuilder
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class ThrottleStep$ReachIntermediate /* extends java.lang.Object*/ {
    during(arg0: java.time.Duration): ThrottleStep;
    during(arg0: long): ThrottleStep;
    equals(arg0: any /*java.lang.Object*/): boolean;
    in(arg0: java.time.Duration): ThrottleStep;
    in(arg0: long): ThrottleStep;
    toString(): string;
  } // end ThrottleStep$ReachIntermediate
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  class ThrottleStep /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.core.controller.throttle.ThrottleStep*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end ThrottleStep
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  interface ActionBuilder /* extends io.gatling.javaapi.core.exec.Executable*/ {
    asScala(): any /*io.gatling.core.action.builder.ActionBuilder*/;
    toChainBuilder(): ChainBuilder;
  } // end ActionBuilder
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  interface CheckBuilder {
    asScala(): any /*io.gatling.core.check.CheckBuilder*/;
    type(): any /*io.gatling.javaapi.core.CheckBuilder$CheckType*/;
  } // end CheckBuilder
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  interface CheckBuilder$CaptureGroupCheckBuilder /* extends CheckBuilder$MultipleFind<any>*/ {
    allCaptureGroups(): CheckBuilder$MultipleFind<java.util.List<string>>;
    asScala(): any /*io.gatling.core.check.CheckBuilder*/;
    captureGroups(arg0: int): CheckBuilder$MultipleFind<java.util.List<string>>;
    count(): CheckBuilder$Validate<int | null>;
    exists(): CheckBuilder$Final;
    find<JavaX>(): CheckBuilder$Validate<JavaX>;
    find<JavaX>(arg0: int): CheckBuilder$Validate<JavaX>;
    findAll<JavaX>(): CheckBuilder$Validate<java.util.List<JavaX>>;
    findRandom<JavaX>(): CheckBuilder$Validate<JavaX>;
    findRandom<JavaX>(arg0: int): CheckBuilder$Validate<java.util.List<JavaX>>;
    findRandom<JavaX>(arg0: int, arg1: boolean): CheckBuilder$Validate<java.util.List<JavaX>>;
    gt<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    gt<X>(arg0: X): CheckBuilder$Final;
    gtEL(arg0: string): CheckBuilder$Final;
    gte<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    gte<X>(arg0: X): CheckBuilder$Final;
    gteEL(arg0: string): CheckBuilder$Final;
    in<X>(...arg0: X[]): CheckBuilder$Final;
    in<X>(arg0: Func<Session, java.util.List<X>>): CheckBuilder$Final;
    in<X>(arg0: java.util.List<X>): CheckBuilder$Final;
    inEL(arg0: string): CheckBuilder$Final;
    is<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    is<X>(arg0: X): CheckBuilder$Final;
    isEL(arg0: string): CheckBuilder$Final;
    isNull(): CheckBuilder$Final;
    logActualValueInError(arg0: boolean): CheckBuilder$Final;
    lt<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    lt<X>(arg0: X): CheckBuilder$Final;
    ltEL(arg0: string): CheckBuilder$Final;
    lte<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    lte<X>(arg0: X): CheckBuilder$Final;
    lteEL(arg0: string): CheckBuilder$Final;
    name(arg0: string): CheckBuilder$Final;
    not<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    not<X>(arg0: X): CheckBuilder$Final;
    notEL(arg0: string): CheckBuilder$Final;
    notExists(): CheckBuilder$Final;
    notNull(): CheckBuilder$Final;
    optional(): CheckBuilder$Final;
    saveAs(arg0: string): CheckBuilder$Final;
    shouldBe<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    shouldBe<X>(arg0: X): CheckBuilder$Final;
    transform<X, X2>(arg0: Func<X, X2>): CheckBuilder$Validate<X2>;
    transformWithSession<X, X2>(arg0: BiFunction<X, Session, X2>): CheckBuilder$Validate<X2>;
    type(): any /*io.gatling.javaapi.core.CheckBuilder$CheckType*/;
    validate<X>(arg0: string, arg1: BiFunction<X, Session, X>): CheckBuilder$Final;
    verify<X>(arg0: string, arg1: BiFunction<X, Session, string>): CheckBuilder$Final;
    withDefault<X>(arg0: Func<Session, X>): CheckBuilder$Validate<X>;
    withDefault<X>(arg0: X): CheckBuilder$Validate<X>;
    withDefaultEl<X>(arg0: string): CheckBuilder$Validate<X>;
    within<X>(...arg0: X[]): CheckBuilder$Final;
    within<X>(arg0: Func<Session, java.util.List<X>>): CheckBuilder$Final;
    within<X>(arg0: java.util.List<X>): CheckBuilder$Final;
    withinEL(arg0: string): CheckBuilder$Final;
  } // end CheckBuilder$CaptureGroupCheckBuilder
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  interface CheckBuilder$Final /* extends CheckBuilder*/ {
    asScala(): any /*io.gatling.core.check.CheckBuilder*/;
    logActualValueInError(arg0: boolean): CheckBuilder$Final;
    name(arg0: string): CheckBuilder$Final;
    saveAs(arg0: string): CheckBuilder$Final;
    type(): any /*io.gatling.javaapi.core.CheckBuilder$CheckType*/;
  } // end CheckBuilder$Final
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  interface CheckBuilder$Find<JavaX> /* extends CheckBuilder$Validate<JavaX>*/ {
    asScala(): any /*io.gatling.core.check.CheckBuilder*/;
    exists(): CheckBuilder$Final;
    find(): CheckBuilder$Validate<JavaX>;
    gt<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    gt<X>(arg0: X): CheckBuilder$Final;
    gtEL(arg0: string): CheckBuilder$Final;
    gte<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    gte<X>(arg0: X): CheckBuilder$Final;
    gteEL(arg0: string): CheckBuilder$Final;
    in<X>(...arg0: X[]): CheckBuilder$Final;
    in<X>(arg0: Func<Session, java.util.List<X>>): CheckBuilder$Final;
    in<X>(arg0: java.util.List<X>): CheckBuilder$Final;
    inEL(arg0: string): CheckBuilder$Final;
    is<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    is<X>(arg0: X): CheckBuilder$Final;
    isEL(arg0: string): CheckBuilder$Final;
    isNull(): CheckBuilder$Final;
    logActualValueInError(arg0: boolean): CheckBuilder$Final;
    lt<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    lt<X>(arg0: X): CheckBuilder$Final;
    ltEL(arg0: string): CheckBuilder$Final;
    lte<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    lte<X>(arg0: X): CheckBuilder$Final;
    lteEL(arg0: string): CheckBuilder$Final;
    name(arg0: string): CheckBuilder$Final;
    not<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    not<X>(arg0: X): CheckBuilder$Final;
    notEL(arg0: string): CheckBuilder$Final;
    notExists(): CheckBuilder$Final;
    notNull(): CheckBuilder$Final;
    optional(): CheckBuilder$Final;
    saveAs(arg0: string): CheckBuilder$Final;
    shouldBe<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    shouldBe<X>(arg0: X): CheckBuilder$Final;
    transform<X, X2>(arg0: Func<X, X2>): CheckBuilder$Validate<X2>;
    transformWithSession<X, X2>(arg0: BiFunction<X, Session, X2>): CheckBuilder$Validate<X2>;
    type(): any /*io.gatling.javaapi.core.CheckBuilder$CheckType*/;
    validate<X>(arg0: string, arg1: BiFunction<X, Session, X>): CheckBuilder$Final;
    verify<X>(arg0: string, arg1: BiFunction<X, Session, string>): CheckBuilder$Final;
    withDefault<X>(arg0: Func<Session, X>): CheckBuilder$Validate<X>;
    withDefault<X>(arg0: X): CheckBuilder$Validate<X>;
    withDefaultEl<X>(arg0: string): CheckBuilder$Validate<X>;
    within<X>(...arg0: X[]): CheckBuilder$Final;
    within<X>(arg0: Func<Session, java.util.List<X>>): CheckBuilder$Final;
    within<X>(arg0: java.util.List<X>): CheckBuilder$Final;
    withinEL(arg0: string): CheckBuilder$Final;
  } // end CheckBuilder$Find
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  interface CheckBuilder$JsonOfTypeFind /* extends CheckBuilder$Find<any>*/ {
    asScala(): any /*io.gatling.core.check.CheckBuilder*/;
    exists(): CheckBuilder$Final;
    find<JavaX>(): CheckBuilder$Validate<JavaX>;
    gt<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    gt<X>(arg0: X): CheckBuilder$Final;
    gtEL(arg0: string): CheckBuilder$Final;
    gte<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    gte<X>(arg0: X): CheckBuilder$Final;
    gteEL(arg0: string): CheckBuilder$Final;
    in<X>(...arg0: X[]): CheckBuilder$Final;
    in<X>(arg0: Func<Session, java.util.List<X>>): CheckBuilder$Final;
    in<X>(arg0: java.util.List<X>): CheckBuilder$Final;
    inEL(arg0: string): CheckBuilder$Final;
    is<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    is<X>(arg0: X): CheckBuilder$Final;
    isEL(arg0: string): CheckBuilder$Final;
    isNull(): CheckBuilder$Final;
    logActualValueInError(arg0: boolean): CheckBuilder$Final;
    lt<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    lt<X>(arg0: X): CheckBuilder$Final;
    ltEL(arg0: string): CheckBuilder$Final;
    lte<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    lte<X>(arg0: X): CheckBuilder$Final;
    lteEL(arg0: string): CheckBuilder$Final;
    name(arg0: string): CheckBuilder$Final;
    not<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    not<X>(arg0: X): CheckBuilder$Final;
    notEL(arg0: string): CheckBuilder$Final;
    notExists(): CheckBuilder$Final;
    notNull(): CheckBuilder$Final;
    ofBoolean(): CheckBuilder$Find<boolean | null>;
    ofDouble(): CheckBuilder$Find<double | null>;
    ofInt(): CheckBuilder$Find<int | null>;
    ofList(): CheckBuilder$Find<java.util.List<any /*java.lang.Object*/>>;
    ofLong(): CheckBuilder$Find<long | null>;
    ofMap(): CheckBuilder$Find<java.util.Map<string, any /*java.lang.Object*/>>;
    ofObject(): CheckBuilder$Find<any /*java.lang.Object*/>;
    ofString(): CheckBuilder$Find<string>;
    optional(): CheckBuilder$Final;
    saveAs(arg0: string): CheckBuilder$Final;
    shouldBe<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    shouldBe<X>(arg0: X): CheckBuilder$Final;
    transform<X, X2>(arg0: Func<X, X2>): CheckBuilder$Validate<X2>;
    transformWithSession<X, X2>(arg0: BiFunction<X, Session, X2>): CheckBuilder$Validate<X2>;
    type(): any /*io.gatling.javaapi.core.CheckBuilder$CheckType*/;
    validate<X>(arg0: string, arg1: BiFunction<X, Session, X>): CheckBuilder$Final;
    verify<X>(arg0: string, arg1: BiFunction<X, Session, string>): CheckBuilder$Final;
    withDefault<X>(arg0: Func<Session, X>): CheckBuilder$Validate<X>;
    withDefault<X>(arg0: X): CheckBuilder$Validate<X>;
    withDefaultEl<X>(arg0: string): CheckBuilder$Validate<X>;
    within<X>(...arg0: X[]): CheckBuilder$Final;
    within<X>(arg0: Func<Session, java.util.List<X>>): CheckBuilder$Final;
    within<X>(arg0: java.util.List<X>): CheckBuilder$Final;
    withinEL(arg0: string): CheckBuilder$Final;
  } // end CheckBuilder$JsonOfTypeFind
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  interface CheckBuilder$JsonOfTypeMultipleFind /* extends CheckBuilder$MultipleFind<any>*/ {
    asScala(): any /*io.gatling.core.check.CheckBuilder*/;
    count(): CheckBuilder$Validate<int | null>;
    exists(): CheckBuilder$Final;
    find<JavaX>(): CheckBuilder$Validate<JavaX>;
    find<JavaX>(arg0: int): CheckBuilder$Validate<JavaX>;
    findAll<JavaX>(): CheckBuilder$Validate<java.util.List<JavaX>>;
    findRandom<JavaX>(): CheckBuilder$Validate<JavaX>;
    findRandom<JavaX>(arg0: int): CheckBuilder$Validate<java.util.List<JavaX>>;
    findRandom<JavaX>(arg0: int, arg1: boolean): CheckBuilder$Validate<java.util.List<JavaX>>;
    gt<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    gt<X>(arg0: X): CheckBuilder$Final;
    gtEL(arg0: string): CheckBuilder$Final;
    gte<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    gte<X>(arg0: X): CheckBuilder$Final;
    gteEL(arg0: string): CheckBuilder$Final;
    in<X>(...arg0: X[]): CheckBuilder$Final;
    in<X>(arg0: Func<Session, java.util.List<X>>): CheckBuilder$Final;
    in<X>(arg0: java.util.List<X>): CheckBuilder$Final;
    inEL(arg0: string): CheckBuilder$Final;
    is<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    is<X>(arg0: X): CheckBuilder$Final;
    isEL(arg0: string): CheckBuilder$Final;
    isNull(): CheckBuilder$Final;
    logActualValueInError(arg0: boolean): CheckBuilder$Final;
    lt<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    lt<X>(arg0: X): CheckBuilder$Final;
    ltEL(arg0: string): CheckBuilder$Final;
    lte<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    lte<X>(arg0: X): CheckBuilder$Final;
    lteEL(arg0: string): CheckBuilder$Final;
    name(arg0: string): CheckBuilder$Final;
    not<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    not<X>(arg0: X): CheckBuilder$Final;
    notEL(arg0: string): CheckBuilder$Final;
    notExists(): CheckBuilder$Final;
    notNull(): CheckBuilder$Final;
    ofBoolean(): CheckBuilder$MultipleFind<boolean | null>;
    ofDouble(): CheckBuilder$MultipleFind<double | null>;
    ofInt(): CheckBuilder$MultipleFind<int | null>;
    ofList(): CheckBuilder$MultipleFind<java.util.List<any /*java.lang.Object*/>>;
    ofLong(): CheckBuilder$MultipleFind<long | null>;
    ofMap(): CheckBuilder$MultipleFind<java.util.Map<string, any /*java.lang.Object*/>>;
    ofObject(): CheckBuilder$MultipleFind<any /*java.lang.Object*/>;
    ofString(): CheckBuilder$MultipleFind<string>;
    optional(): CheckBuilder$Final;
    saveAs(arg0: string): CheckBuilder$Final;
    shouldBe<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    shouldBe<X>(arg0: X): CheckBuilder$Final;
    transform<X, X2>(arg0: Func<X, X2>): CheckBuilder$Validate<X2>;
    transformWithSession<X, X2>(arg0: BiFunction<X, Session, X2>): CheckBuilder$Validate<X2>;
    type(): any /*io.gatling.javaapi.core.CheckBuilder$CheckType*/;
    validate<X>(arg0: string, arg1: BiFunction<X, Session, X>): CheckBuilder$Final;
    verify<X>(arg0: string, arg1: BiFunction<X, Session, string>): CheckBuilder$Final;
    withDefault<X>(arg0: Func<Session, X>): CheckBuilder$Validate<X>;
    withDefault<X>(arg0: X): CheckBuilder$Validate<X>;
    withDefaultEl<X>(arg0: string): CheckBuilder$Validate<X>;
    within<X>(...arg0: X[]): CheckBuilder$Final;
    within<X>(arg0: Func<Session, java.util.List<X>>): CheckBuilder$Final;
    within<X>(arg0: java.util.List<X>): CheckBuilder$Final;
    withinEL(arg0: string): CheckBuilder$Final;
  } // end CheckBuilder$JsonOfTypeMultipleFind
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  interface CheckBuilder$MultipleFind<JavaX> /* extends CheckBuilder$Find<JavaX>*/ {
    asScala(): any /*io.gatling.core.check.CheckBuilder*/;
    count(): CheckBuilder$Validate<int | null>;
    exists(): CheckBuilder$Final;
    find(): CheckBuilder$Validate<JavaX>;
    find(arg0: int): CheckBuilder$Validate<JavaX>;
    findAll(): CheckBuilder$Validate<java.util.List<JavaX>>;
    findRandom(): CheckBuilder$Validate<JavaX>;
    findRandom(arg0: int): CheckBuilder$Validate<java.util.List<JavaX>>;
    findRandom(arg0: int, arg1: boolean): CheckBuilder$Validate<java.util.List<JavaX>>;
    gt<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    gt<X>(arg0: X): CheckBuilder$Final;
    gtEL(arg0: string): CheckBuilder$Final;
    gte<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    gte<X>(arg0: X): CheckBuilder$Final;
    gteEL(arg0: string): CheckBuilder$Final;
    in<X>(...arg0: X[]): CheckBuilder$Final;
    in<X>(arg0: Func<Session, java.util.List<X>>): CheckBuilder$Final;
    in<X>(arg0: java.util.List<X>): CheckBuilder$Final;
    inEL(arg0: string): CheckBuilder$Final;
    is<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    is<X>(arg0: X): CheckBuilder$Final;
    isEL(arg0: string): CheckBuilder$Final;
    isNull(): CheckBuilder$Final;
    logActualValueInError(arg0: boolean): CheckBuilder$Final;
    lt<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    lt<X>(arg0: X): CheckBuilder$Final;
    ltEL(arg0: string): CheckBuilder$Final;
    lte<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    lte<X>(arg0: X): CheckBuilder$Final;
    lteEL(arg0: string): CheckBuilder$Final;
    name(arg0: string): CheckBuilder$Final;
    not<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    not<X>(arg0: X): CheckBuilder$Final;
    notEL(arg0: string): CheckBuilder$Final;
    notExists(): CheckBuilder$Final;
    notNull(): CheckBuilder$Final;
    optional(): CheckBuilder$Final;
    saveAs(arg0: string): CheckBuilder$Final;
    shouldBe<X>(arg0: Func<Session, X>): CheckBuilder$Final;
    shouldBe<X>(arg0: X): CheckBuilder$Final;
    transform<X, X2>(arg0: Func<X, X2>): CheckBuilder$Validate<X2>;
    transformWithSession<X, X2>(arg0: BiFunction<X, Session, X2>): CheckBuilder$Validate<X2>;
    type(): any /*io.gatling.javaapi.core.CheckBuilder$CheckType*/;
    validate<X>(arg0: string, arg1: BiFunction<X, Session, X>): CheckBuilder$Final;
    verify<X>(arg0: string, arg1: BiFunction<X, Session, string>): CheckBuilder$Final;
    withDefault<X>(arg0: Func<Session, X>): CheckBuilder$Validate<X>;
    withDefault<X>(arg0: X): CheckBuilder$Validate<X>;
    withDefaultEl<X>(arg0: string): CheckBuilder$Validate<X>;
    within<X>(...arg0: X[]): CheckBuilder$Final;
    within<X>(arg0: Func<Session, java.util.List<X>>): CheckBuilder$Final;
    within<X>(arg0: java.util.List<X>): CheckBuilder$Final;
    withinEL(arg0: string): CheckBuilder$Final;
  } // end CheckBuilder$MultipleFind
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  interface CheckBuilder$Validate<X> /* extends CheckBuilder$Final*/ {
    asScala(): any /*io.gatling.core.check.CheckBuilder*/;
    exists(): CheckBuilder$Final;
    gt(arg0: Func<Session, X>): CheckBuilder$Final;
    gt(arg0: X): CheckBuilder$Final;
    gtEL(arg0: string): CheckBuilder$Final;
    gte(arg0: Func<Session, X>): CheckBuilder$Final;
    gte(arg0: X): CheckBuilder$Final;
    gteEL(arg0: string): CheckBuilder$Final;
    in(...arg0: X[]): CheckBuilder$Final;
    in(arg0: Func<Session, java.util.List<X>>): CheckBuilder$Final;
    in(arg0: java.util.List<X>): CheckBuilder$Final;
    inEL(arg0: string): CheckBuilder$Final;
    is(arg0: Func<Session, X>): CheckBuilder$Final;
    is(arg0: X): CheckBuilder$Final;
    isEL(arg0: string): CheckBuilder$Final;
    isNull(): CheckBuilder$Final;
    logActualValueInError(arg0: boolean): CheckBuilder$Final;
    lt(arg0: Func<Session, X>): CheckBuilder$Final;
    lt(arg0: X): CheckBuilder$Final;
    ltEL(arg0: string): CheckBuilder$Final;
    lte(arg0: Func<Session, X>): CheckBuilder$Final;
    lte(arg0: X): CheckBuilder$Final;
    lteEL(arg0: string): CheckBuilder$Final;
    name(arg0: string): CheckBuilder$Final;
    not(arg0: Func<Session, X>): CheckBuilder$Final;
    not(arg0: X): CheckBuilder$Final;
    notEL(arg0: string): CheckBuilder$Final;
    notExists(): CheckBuilder$Final;
    notNull(): CheckBuilder$Final;
    optional(): CheckBuilder$Final;
    saveAs(arg0: string): CheckBuilder$Final;
    shouldBe(arg0: Func<Session, X>): CheckBuilder$Final;
    shouldBe(arg0: X): CheckBuilder$Final;
    transform<X2>(arg0: Func<X, X2>): CheckBuilder$Validate<X2>;
    transformWithSession<X2>(arg0: BiFunction<X, Session, X2>): CheckBuilder$Validate<X2>;
    type(): any /*io.gatling.javaapi.core.CheckBuilder$CheckType*/;
    validate(arg0: string, arg1: BiFunction<X, Session, X>): CheckBuilder$Final;
    verify(arg0: string, arg1: BiFunction<X, Session, string>): CheckBuilder$Final;
    withDefault(arg0: Func<Session, X>): CheckBuilder$Validate<X>;
    withDefault(arg0: X): CheckBuilder$Validate<X>;
    withDefaultEl(arg0: string): CheckBuilder$Validate<X>;
    within(...arg0: X[]): CheckBuilder$Final;
    within(arg0: Func<Session, java.util.List<X>>): CheckBuilder$Final;
    within(arg0: java.util.List<X>): CheckBuilder$Final;
    withinEL(arg0: string): CheckBuilder$Final;
  } // end CheckBuilder$Validate
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  interface FeederBuilder$FileBased<T> /* extends FeederBuilder<T>*/ {
    asScala(): any /*scala.Function0*/;
    circular(): FeederBuilder$FileBased<T>;
    perUser(): FeederBuilder$FileBased<T>;
    queue(): FeederBuilder$FileBased<T>;
    random(): FeederBuilder$FileBased<T>;
    readRecords(): java.util.List<java.util.Map<string, any /*java.lang.Object*/>>;
    recordsCount(): int;
    shard(): FeederBuilder$FileBased<T>;
    shuffle(): FeederBuilder$FileBased<T>;
    transform(arg0: BiFunction<string, T, any /*java.lang.Object*/>): FeederBuilder<any /*java.lang.Object*/>;
    unzip(): FeederBuilder$FileBased<T>;
  } // end FeederBuilder$FileBased
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  interface FeederBuilder$SeparatedValues<T> /* extends FeederBuilder$FileBased<T>*/ {
    asScala(): any /*scala.Function0*/;
    circular(): FeederBuilder$SeparatedValues<T>;
    headers(arg0: string, ...arg1: string[]): FeederBuilder$SeparatedValues<T>;
    perUser(): FeederBuilder$SeparatedValues<T>;
    queue(): FeederBuilder$SeparatedValues<T>;
    random(): FeederBuilder$SeparatedValues<T>;
    readRecords(): java.util.List<java.util.Map<string, any /*java.lang.Object*/>>;
    recordsCount(): int;
    shard(): FeederBuilder$SeparatedValues<T>;
    shuffle(): FeederBuilder$SeparatedValues<T>;
    transform(arg0: BiFunction<string, T, any /*java.lang.Object*/>): FeederBuilder<any /*java.lang.Object*/>;
    unzip(): FeederBuilder$SeparatedValues<T>;
  } // end FeederBuilder$SeparatedValues
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  interface FeederBuilder<T> {
    asScala(): any /*scala.Function0*/;
    circular(): FeederBuilder<T>;
    perUser(): FeederBuilder<T>;
    queue(): FeederBuilder<T>;
    random(): FeederBuilder<T>;
    readRecords(): java.util.List<java.util.Map<string, any /*java.lang.Object*/>>;
    recordsCount(): int;
    shard(): FeederBuilder<T>;
    shuffle(): FeederBuilder<T>;
    transform(arg0: BiFunction<string, T, any /*java.lang.Object*/>): FeederBuilder<any /*java.lang.Object*/>;
  } // end FeederBuilder
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core {
  interface ProtocolBuilder {
    protocol(): any /*io.gatling.core.protocol.Protocol*/;
  } // end ProtocolBuilder
} // end namespace io.gatling.javaapi.core
declare namespace io.gatling.javaapi.core.condition {
  class DoIf$Then<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end DoIf$Then
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  class DoIfEquals$Then<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end DoIfEquals$Then
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  class DoIfEqualsOrElse$Then<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(
      arg0: io.gatling.javaapi.core.exec.Executable,
      ...arg1: io.gatling.javaapi.core.exec.Executable[]
    ): any; /*io.gatling.javaapi.core.condition.DoIfEqualsOrElse$OrElse*/
    toString(): string;
  } // end DoIfEqualsOrElse$Then
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  class DoIfOrElse$OrElse<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    orElse(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end DoIfOrElse$OrElse
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  class DoIfOrElse$Then<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(
      arg0: io.gatling.javaapi.core.exec.Executable,
      ...arg1: io.gatling.javaapi.core.exec.Executable[]
    ): DoIfOrElse$OrElse<T>;
    toString(): string;
  } // end DoIfOrElse$Then
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  class DoSwitch$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(...arg0: io.gatling.javaapi.core.Choice$WithKey[]): T;
    on(arg0: java.util.List<io.gatling.javaapi.core.Choice$WithKey>): T;
    toString(): string;
  } // end DoSwitch$On
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  class DoSwitchOrElse$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(...arg0: io.gatling.javaapi.core.Choice$WithKey[]): DoSwitchOrElse$OrElse<T>;
    on(arg0: java.util.List<io.gatling.javaapi.core.Choice$WithKey>): DoSwitchOrElse$OrElse<T>;
    toString(): string;
  } // end DoSwitchOrElse$On
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  class DoSwitchOrElse$OrElse<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    orElse(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end DoSwitchOrElse$OrElse
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  class RandomSwitch$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(...arg0: io.gatling.javaapi.core.Choice$WithWeight[]): T;
    on(arg0: java.util.List<io.gatling.javaapi.core.Choice$WithWeight>): T;
    toString(): string;
  } // end RandomSwitch$On
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  class RandomSwitchOrElse$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(...arg0: io.gatling.javaapi.core.Choice$WithWeight[]): RandomSwitchOrElse$OrElse<T>;
    on(arg0: java.util.List<io.gatling.javaapi.core.Choice$WithWeight>): RandomSwitchOrElse$OrElse<T>;
    toString(): string;
  } // end RandomSwitchOrElse$On
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  class RandomSwitchOrElse$OrElse<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    orElse(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end RandomSwitchOrElse$OrElse
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  class RoundRobinSwitch$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    on(arg0: java.util.List<io.gatling.javaapi.core.ChainBuilder>): T;
    toString(): string;
  } // end RoundRobinSwitch$On
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  class UniformRandomSwitch$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    on(arg0: java.util.List<io.gatling.javaapi.core.ChainBuilder>): T;
    toString(): string;
  } // end UniformRandomSwitch$On
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  interface DoIf<T, W> {
    doIf(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>): DoIf$Then<T>;
    doIf(arg0: string): DoIf$Then<T>;
  } // end DoIf
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  interface DoIfEquals<T, W> {
    doIfEquals(
      arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): DoIfEquals$Then<T>;
    doIfEquals(
      arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>,
      arg1: any /*java.lang.Object*/
    ): DoIfEquals$Then<T>;
    doIfEquals(arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>, arg1: string): DoIfEquals$Then<T>;
    doIfEquals(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): DoIfEquals$Then<T>;
    doIfEquals(arg0: string, arg1: any /*java.lang.Object*/): DoIfEquals$Then<T>;
    doIfEquals(arg0: string, arg1: string): DoIfEquals$Then<T>;
  } // end DoIfEquals
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  interface DoIfEqualsOrElse<T, W> {
    doIfEqualsOrElse(
      arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse(
      arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>,
      arg1: any /*java.lang.Object*/
    ): DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse(
      arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>,
      arg1: string
    ): DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse(arg0: string, arg1: any /*java.lang.Object*/): DoIfEqualsOrElse$Then<T>;
    doIfEqualsOrElse(arg0: string, arg1: string): DoIfEqualsOrElse$Then<T>;
  } // end DoIfEqualsOrElse
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  interface DoIfOrElse<T, W> {
    doIfOrElse(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>): DoIfOrElse$Then<T>;
    doIfOrElse(arg0: string): DoIfOrElse$Then<T>;
  } // end DoIfOrElse
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  interface DoSwitch<T, W> {
    doSwitch(arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): DoSwitch$On<T>;
    doSwitch(arg0: string): DoSwitch$On<T>;
  } // end DoSwitch
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  interface DoSwitchOrElse<T, W> {
    doSwitchOrElse(arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): DoSwitchOrElse$On<T>;
    doSwitchOrElse(arg0: string): DoSwitchOrElse$On<T>;
  } // end DoSwitchOrElse
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  interface RandomSwitch<T, W> {
    randomSwitch(): RandomSwitch$On<T>;
  } // end RandomSwitch
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  interface RandomSwitchOrElse<T, W> {
    randomSwitchOrElse(): RandomSwitchOrElse$On<T>;
  } // end RandomSwitchOrElse
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  interface RoundRobinSwitch<T, W> {
    roundRobinSwitch(): RoundRobinSwitch$On<T>;
  } // end RoundRobinSwitch
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.condition {
  interface UniformRandomSwitch<T, W> {
    uniformRandomSwitch(): UniformRandomSwitch$On<T>;
  } // end UniformRandomSwitch
} // end namespace io.gatling.javaapi.core.condition
declare namespace io.gatling.javaapi.core.error {
  class Errors$ExitBlockOnFail<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end Errors$ExitBlockOnFail
} // end namespace io.gatling.javaapi.core.error
declare namespace io.gatling.javaapi.core.error {
  class Errors$TryMax<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end Errors$TryMax
} // end namespace io.gatling.javaapi.core.error
declare namespace io.gatling.javaapi.core.error {
  interface Errors<T, W> {
    crashLoadGenerator(arg0: Func<io.gatling.javaapi.core.Session, string>): T;
    crashLoadGenerator(arg0: string): T;
    crashLoadGeneratorIf(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, boolean | null>
    ): T;
    crashLoadGeneratorIf(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    crashLoadGeneratorIf(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, boolean | null>): T;
    crashLoadGeneratorIf(arg0: string, arg1: string): T;
    exitBlockOnFail(): Errors$ExitBlockOnFail<T>;
    exitHere(): T;
    exitHereIf(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>): T;
    exitHereIf(arg0: string): T;
    exitHereIfFailed(): T;
    stopLoadGenerator(arg0: Func<io.gatling.javaapi.core.Session, string>): T;
    stopLoadGenerator(arg0: string): T;
    stopLoadGeneratorIf(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, boolean | null>
    ): T;
    stopLoadGeneratorIf(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    stopLoadGeneratorIf(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, boolean | null>): T;
    stopLoadGeneratorIf(arg0: string, arg1: string): T;
    tryMax(arg0: Func<io.gatling.javaapi.core.Session, int | null>): Errors$TryMax<T>;
    tryMax(arg0: Func<io.gatling.javaapi.core.Session, int | null>, arg1: string): Errors$TryMax<T>;
    tryMax(arg0: int): Errors$TryMax<T>;
    tryMax(arg0: int, arg1: string): Errors$TryMax<T>;
    tryMax(arg0: string): Errors$TryMax<T>;
    tryMax(arg0: string, arg1: string): Errors$TryMax<T>;
  } // end Errors
} // end namespace io.gatling.javaapi.core.error
declare namespace io.gatling.javaapi.core.exec {
  interface Execs<T, W> {
    exec(arg0: Executable, ...arg1: Executable[]): T;
    exec(arg0: Func<io.gatling.javaapi.core.Session, io.gatling.javaapi.core.Session>): T;
    exec(arg0: java.util.List<io.gatling.javaapi.core.ChainBuilder>): T;
    setInSession(arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>, arg1: string): T;
    setInSession(arg0: string, arg1: string): T;
  } // end Execs
} // end namespace io.gatling.javaapi.core.exec
declare namespace io.gatling.javaapi.core.exec {
  interface Executable {
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
  } // end Executable
} // end namespace io.gatling.javaapi.core.exec
declare namespace io.gatling.javaapi.core.feed {
  interface Feeds<T, W> {
    feed(arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>): T;
    feed(
      arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>,
      arg1: Func<io.gatling.javaapi.core.Session, int | null>
    ): T;
    feed(arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>, arg1: int): T;
    feed(arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>, arg1: string): T;
    feed(arg0: io.gatling.javaapi.core.FeederBuilder<any /*java.lang.Object*/>): T;
    feed(
      arg0: io.gatling.javaapi.core.FeederBuilder<any /*java.lang.Object*/>,
      arg1: Func<io.gatling.javaapi.core.Session, int | null>
    ): T;
    feed(arg0: io.gatling.javaapi.core.FeederBuilder<any /*java.lang.Object*/>, arg1: int): T;
    feed(arg0: io.gatling.javaapi.core.FeederBuilder<any /*java.lang.Object*/>, arg1: string): T;
    feed(arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>): T;
    feed(
      arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>,
      arg1: Func<io.gatling.javaapi.core.Session, int | null>
    ): T;
    feed(arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>, arg1: int): T;
    feed(arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>, arg1: string): T;
  } // end Feeds
} // end namespace io.gatling.javaapi.core.feed
declare namespace io.gatling.javaapi.core.group {
  class Groups$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end Groups$On
} // end namespace io.gatling.javaapi.core.group
declare namespace io.gatling.javaapi.core.group {
  interface Groups<T, W> {
    group(arg0: Func<io.gatling.javaapi.core.Session, string>): Groups$On<T>;
    group(arg0: string): Groups$On<T>;
  } // end Groups
} // end namespace io.gatling.javaapi.core.group
declare namespace io.gatling.javaapi.core.loop {
  class AsLongAs$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end AsLongAs$On
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  class AsLongAsDuring$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end AsLongAsDuring$On
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  class DoWhile$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end DoWhile$On
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  class DoWhileDuring$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end DoWhileDuring$On
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  class During$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end During$On
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  class ForEach$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end ForEach$On
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  class Forever$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end Forever$On
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  class Repeat$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(arg0: io.gatling.javaapi.core.exec.Executable, ...arg1: io.gatling.javaapi.core.exec.Executable[]): T;
    toString(): string;
  } // end Repeat$On
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  interface AsLongAs<T, W> {
    asLongAs(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>): AsLongAs$On<T>;
    asLongAs(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>, arg1: boolean): AsLongAs$On<T>;
    asLongAs(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>, arg1: string): AsLongAs$On<T>;
    asLongAs(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>, arg1: string, arg2: boolean): AsLongAs$On<T>;
    asLongAs(arg0: string): AsLongAs$On<T>;
    asLongAs(arg0: string, arg1: boolean): AsLongAs$On<T>;
    asLongAs(arg0: string, arg1: string): AsLongAs$On<T>;
    asLongAs(arg0: string, arg1: string, arg2: boolean): AsLongAs$On<T>;
  } // end AsLongAs
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  interface AsLongAsDuring<T, W> {
    asLongAsDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg2: boolean
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg2: string
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: java.time.Duration
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: boolean
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string,
      arg3: boolean
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>, arg1: long): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: long,
      arg2: boolean
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: long,
      arg2: string
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: long,
      arg2: string,
      arg3: boolean
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>, arg1: string): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: string,
      arg2: boolean
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: string,
      arg2: string
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: string,
      arg2: string,
      arg3: boolean
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg2: boolean
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg2: string
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: java.time.Duration): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: java.time.Duration, arg2: boolean): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: java.time.Duration, arg2: string): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: java.time.Duration, arg2: string, arg3: boolean): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: long): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: long, arg2: boolean): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: long, arg2: string): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: long, arg2: string, arg3: boolean): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: string): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: string, arg2: boolean): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: string, arg2: string): AsLongAsDuring$On<T>;
    asLongAsDuring(arg0: string, arg1: string, arg2: string, arg3: boolean): AsLongAsDuring$On<T>;
  } // end AsLongAsDuring
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  interface DoWhile<T, W> {
    doWhile(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>): DoWhile$On<T>;
    doWhile(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>, arg1: string): DoWhile$On<T>;
    doWhile(arg0: string): DoWhile$On<T>;
    doWhile(arg0: string, arg1: string): DoWhile$On<T>;
  } // end DoWhile
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  interface DoWhileDuring<T, W> {
    doWhileDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>
    ): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg2: boolean
    ): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg2: string
    ): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: java.time.Duration
    ): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: boolean
    ): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string
    ): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: java.time.Duration,
      arg2: string,
      arg3: boolean
    ): DoWhileDuring$On<T>;
    doWhileDuring(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>, arg1: long): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: long,
      arg2: boolean
    ): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: long,
      arg2: string
    ): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: long,
      arg2: string,
      arg3: boolean
    ): DoWhileDuring$On<T>;
    doWhileDuring(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>, arg1: string): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: string,
      arg2: boolean
    ): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: string,
      arg2: string
    ): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
      arg1: string,
      arg2: string,
      arg3: boolean
    ): DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg2: boolean
    ): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg2: string
    ): DoWhileDuring$On<T>;
    doWhileDuring(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg2: string,
      arg3: boolean
    ): DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: java.time.Duration): DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: java.time.Duration, arg2: boolean): DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: java.time.Duration, arg2: string): DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: java.time.Duration, arg2: string, arg3: boolean): DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: long): DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: long, arg2: boolean): DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: long, arg2: string): DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: long, arg2: string, arg3: boolean): DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: string): DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: string, arg2: boolean): DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: string, arg2: string): DoWhileDuring$On<T>;
    doWhileDuring(arg0: string, arg1: string, arg2: string, arg3: boolean): DoWhileDuring$On<T>;
  } // end DoWhileDuring
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  interface During<T, W> {
    during(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): During$On<T>;
    during(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>, arg1: boolean): During$On<T>;
    during(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>, arg1: string): During$On<T>;
    during(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>, arg1: string, arg2: boolean): During$On<T>;
    during(arg0: java.time.Duration): During$On<T>;
    during(arg0: java.time.Duration, arg1: boolean): During$On<T>;
    during(arg0: java.time.Duration, arg1: string): During$On<T>;
    during(arg0: java.time.Duration, arg1: string, arg2: boolean): During$On<T>;
    during(arg0: long): During$On<T>;
    during(arg0: long, arg1: boolean): During$On<T>;
    during(arg0: long, arg1: string): During$On<T>;
    during(arg0: long, arg1: string, arg2: boolean): During$On<T>;
    during(arg0: string): During$On<T>;
    during(arg0: string, arg1: boolean): During$On<T>;
    during(arg0: string, arg1: string): During$On<T>;
    during(arg0: string, arg1: string, arg2: boolean): During$On<T>;
  } // end During
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  interface ForEach<T, W> {
    foreach(
      arg0: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>,
      arg1: string
    ): ForEach$On<T>;
    foreach(
      arg0: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>,
      arg1: string,
      arg2: string
    ): ForEach$On<T>;
    foreach(arg0: java.util.List<any /*java.lang.Object*/>, arg1: string): ForEach$On<T>;
    foreach(arg0: java.util.List<any /*java.lang.Object*/>, arg1: string, arg2: string): ForEach$On<T>;
    foreach(arg0: string, arg1: string): ForEach$On<T>;
    foreach(arg0: string, arg1: string, arg2: string): ForEach$On<T>;
  } // end ForEach
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  interface Forever<T, W> {
    forever(): Forever$On<T>;
    forever(arg0: string): Forever$On<T>;
  } // end Forever
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.loop {
  interface Repeat<T, W> {
    repeat(arg0: Func<io.gatling.javaapi.core.Session, int | null>): Repeat$On<T>;
    repeat(arg0: Func<io.gatling.javaapi.core.Session, int | null>, arg1: string): Repeat$On<T>;
    repeat(arg0: int): Repeat$On<T>;
    repeat(arg0: int, arg1: string): Repeat$On<T>;
    repeat(arg0: string): Repeat$On<T>;
    repeat(arg0: string, arg1: string): Repeat$On<T>;
  } // end Repeat
} // end namespace io.gatling.javaapi.core.loop
declare namespace io.gatling.javaapi.core.pause {
  interface Paces<T, W> {
    pace(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): T;
    pace(
      arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>
    ): T;
    pace(
      arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg2: string
    ): T;
    pace(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>, arg1: string): T;
    pace(arg0: java.time.Duration): T;
    pace(arg0: java.time.Duration, arg1: java.time.Duration): T;
    pace(arg0: java.time.Duration, arg1: java.time.Duration, arg2: string): T;
    pace(arg0: java.time.Duration, arg1: string): T;
    pace(arg0: long): T;
    pace(arg0: long, arg1: long): T;
    pace(arg0: long, arg1: long, arg2: string): T;
    pace(arg0: long, arg1: string): T;
    pace(arg0: string): T;
    pace(arg0: string, arg1: string): T;
    pace(arg0: string, arg1: string, arg2: string): T;
  } // end Paces
} // end namespace io.gatling.javaapi.core.pause
declare namespace io.gatling.javaapi.core.pause {
  interface Pauses<T, W> {
    pause(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): T;
    pause(
      arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>
    ): T;
    pause(
      arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
      arg2: io.gatling.javaapi.core.PauseType
    ): T;
    pause(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>, arg1: io.gatling.javaapi.core.PauseType): T;
    pause(arg0: java.time.Duration): T;
    pause(arg0: java.time.Duration, arg1: io.gatling.javaapi.core.PauseType): T;
    pause(arg0: java.time.Duration, arg1: java.time.Duration): T;
    pause(arg0: java.time.Duration, arg1: java.time.Duration, arg2: io.gatling.javaapi.core.PauseType): T;
    pause(arg0: long): T;
    pause(arg0: long, arg1: io.gatling.javaapi.core.PauseType): T;
    pause(arg0: long, arg1: long): T;
    pause(arg0: long, arg1: long, arg2: io.gatling.javaapi.core.PauseType): T;
    pause(arg0: string): T;
    pause(arg0: string, arg1: io.gatling.javaapi.core.PauseType): T;
    pause(arg0: string, arg1: string): T;
    pause(arg0: string, arg1: string, arg2: io.gatling.javaapi.core.PauseType): T;
  } // end Pauses
} // end namespace io.gatling.javaapi.core.pause
declare namespace io.gatling.javaapi.core.pause {
  interface RendezVous<T, W> {
    rendezVous(arg0: int): T;
    rendezVous(arg0: int, arg1: java.time.Duration): T;
    rendezVous(arg0: int, arg1: long): T;
  } // end RendezVous
} // end namespace io.gatling.javaapi.core.pause
declare namespace io.gatling.javaapi.graphql {
  /* enum */ class GraphQlOperationType /* extends java.lang.Enum<any>*/ {
    // QUERY:GraphQlOperationType;
    // MUTATION:GraphQlOperationType;
    // SUBSCRIPTION:GraphQlOperationType;

    compareTo<E>(arg0: E): int;
    describeConstable(): java.util.Optional<any /*java.lang.Enum$EnumDesc*/>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    getDeclaringClass<E>(): java.lang.Class<E>;
    keyword(): string;
    name(): string;
    ordinal(): int;
    toString(): string;
  } // end GraphQlOperationType
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  class GraphQl /* extends java.lang.Object*/ {
    readonly data: GraphQlJsonScope;
    readonly errors: GraphQlJsonScope;
    readonly extensions: GraphQlJsonScope;
    automaticPersistedQueries(): GraphQlProtocolBuilder;
    automaticPersistedQueriesOverGet(): GraphQlProtocolBuilder;
    document(arg0: string): GraphQlRequestActionBuilder;
    dynamicDocument(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): GraphQlDynamicRequestActionBuilder;
    dynamicDocument(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: string
    ): GraphQlDynamicRequestActionBuilder;
    dynamicDocument(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): GraphQlDynamicRequestActionBuilder;
    dynamicDocument(arg0: string, arg1: string): GraphQlDynamicRequestActionBuilder;
    endpoint(arg0: Func<io.gatling.javaapi.core.Session, string>): GraphQlProtocolBuilder;
    endpoint(arg0: string): GraphQlProtocolBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    failOnDataNull(): GraphQlProtocolBuilder;
    failOnErrors(): GraphQlProtocolBuilder;
    file(arg0: string): GraphQlRequestActionBuilder;
    ignoreErrors(): GraphQlProtocolBuilder;
    mutation(arg0: string): GraphQlRequestActionBuilder;
    queriesOverGet(): GraphQlProtocolBuilder;
    query(arg0: string): GraphQlRequestActionBuilder;
    requireNamedOperations(): GraphQlProtocolBuilder;
    sharePersistedQueries(): GraphQlProtocolBuilder;
    toString(): string;
    wsEndpoint(arg0: Func<io.gatling.javaapi.core.Session, string>): GraphQlProtocolBuilder;
    wsEndpoint(arg0: string): GraphQlProtocolBuilder;
  } // end GraphQl
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  class GraphQlDocument /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    operationName(): string;
    operationType(): GraphQlOperationType;
    raw(): string;
    rootFields(): java.util.List<string>;
    sha256(): string;
    sourcePath(): string;
    toString(): string;
  } // end GraphQlDocument
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  class GraphQlDsl /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end GraphQlDsl
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  class GraphQlDynamicRequestActionBuilder /* extends GraphQlRequestActionBuilderBase<any, any>*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    check<T>(...arg0: io.gatling.javaapi.core.CheckBuilder[]): T;
    check<T>(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): T;
    checkIf(
      arg0: BiFunction<io.gatling.http.response.Response, io.gatling.javaapi.core.Session, boolean | null>
    ): any; /*io.gatling.javaapi.graphql.GraphQlRequestActionBuilderBase$Condition*/
    checkIf(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
    ): any; /*io.gatling.javaapi.graphql.GraphQlRequestActionBuilderBase$Condition*/
    checkIf(arg0: string): any; /*io.gatling.javaapi.graphql.GraphQlRequestActionBuilderBase$Condition*/
    credentials<T>(arg0: io.gatling.javaapi.http.Credentials): T;
    disableCors<T>(): T;
    endpoint<T>(arg0: Func<io.gatling.javaapi.core.Session, string>): T;
    endpoint<T>(arg0: string): T;
    equals(arg0: any /*java.lang.Object*/): boolean;
    header<T>(arg0: any /*java.lang.CharSequence*/, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    header<T>(arg0: any /*java.lang.CharSequence*/, arg1: string): T;
    headers<T>(arg0: java.util.Map<any /*java.lang.CharSequence*/, string>): T;
    ignoreProtocolChecks<T>(): T;
    notSilent<T>(): T;
    operationName(arg0: Func<io.gatling.javaapi.core.Session, string>): GraphQlDynamicRequestActionBuilder;
    operationName(arg0: string): GraphQlDynamicRequestActionBuilder;
    postCheck<T>(arg0: Func<io.gatling.javaapi.core.Session, io.gatling.javaapi.core.Session>): T;
    requestName<T>(arg0: Func<io.gatling.javaapi.core.Session, string>): T;
    requestName<T>(arg0: string): T;
    requestTimeout<T>(arg0: java.time.Duration): T;
    silent<T>(): T;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
    variable<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): T;
    variable<T>(arg0: string, arg1: any /*java.lang.Object*/): T;
    variable<T>(arg0: string, arg1: string): T;
    variables<T>(arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>): T;
    variables<T>(arg0: java.util.Map<string, any /*java.lang.Object*/>): T;
    variablesJson<T>(arg0: string): T;
  } // end GraphQlDynamicRequestActionBuilder
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  class GraphQlJsonScope /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    jmesPath(arg0: string): io.gatling.javaapi.core.CheckBuilder$JsonOfTypeFind;
    jsonPath(arg0: string): io.gatling.javaapi.core.CheckBuilder$JsonOfTypeMultipleFind;
    toString(): string;
  } // end GraphQlJsonScope
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  class GraphQlProtocolBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ProtocolBuilder*/ {
    automaticPersistedQueries(): GraphQlProtocolBuilder;
    automaticPersistedQueriesOverGet(): GraphQlProtocolBuilder;
    endpoint(arg0: Func<io.gatling.javaapi.core.Session, string>): GraphQlProtocolBuilder;
    endpoint(arg0: string): GraphQlProtocolBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    failOnDataNull(): GraphQlProtocolBuilder;
    failOnErrors(): GraphQlProtocolBuilder;
    ignoreErrors(): GraphQlProtocolBuilder;
    inferOperationName(arg0: GraphQlOperationNaming): GraphQlProtocolBuilder;
    inferOperationNameFromFileName(): GraphQlProtocolBuilder;
    inferOperationNameFromHash(): GraphQlProtocolBuilder;
    inferOperationNameFromRootFields(): GraphQlProtocolBuilder;
    protocol(): any; /*io.gatling.core.protocol.Protocol*/
    queriesOverGet(): GraphQlProtocolBuilder;
    requireNamedOperations(): GraphQlProtocolBuilder;
    sharePersistedQueries(): GraphQlProtocolBuilder;
    toString(): string;
    wsEndpoint(arg0: Func<io.gatling.javaapi.core.Session, string>): GraphQlProtocolBuilder;
    wsEndpoint(arg0: string): GraphQlProtocolBuilder;
  } // end GraphQlProtocolBuilder
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  class GraphQlRequestActionBuilder /* extends GraphQlRequestActionBuilderBase<any, any>*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    check<T>(...arg0: io.gatling.javaapi.core.CheckBuilder[]): T;
    check<T>(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): T;
    checkIf(
      arg0: BiFunction<io.gatling.http.response.Response, io.gatling.javaapi.core.Session, boolean | null>
    ): any; /*io.gatling.javaapi.graphql.GraphQlRequestActionBuilderBase$Condition*/
    checkIf(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
    ): any; /*io.gatling.javaapi.graphql.GraphQlRequestActionBuilderBase$Condition*/
    checkIf(arg0: string): any; /*io.gatling.javaapi.graphql.GraphQlRequestActionBuilderBase$Condition*/
    credentials<T>(arg0: io.gatling.javaapi.http.Credentials): T;
    disableCors<T>(): T;
    endpoint<T>(arg0: Func<io.gatling.javaapi.core.Session, string>): T;
    endpoint<T>(arg0: string): T;
    equals(arg0: any /*java.lang.Object*/): boolean;
    header<T>(arg0: any /*java.lang.CharSequence*/, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    header<T>(arg0: any /*java.lang.CharSequence*/, arg1: string): T;
    headers<T>(arg0: java.util.Map<any /*java.lang.CharSequence*/, string>): T;
    ignoreProtocolChecks<T>(): T;
    notSilent<T>(): T;
    operationName(arg0: string): GraphQlRequestActionBuilder;
    overGet(): GraphQlRequestActionBuilder;
    postCheck<T>(arg0: Func<io.gatling.javaapi.core.Session, io.gatling.javaapi.core.Session>): T;
    requestName<T>(arg0: Func<io.gatling.javaapi.core.Session, string>): T;
    requestName<T>(arg0: string): T;
    requestTimeout<T>(arg0: java.time.Duration): T;
    silent<T>(): T;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
    variable<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): T;
    variable<T>(arg0: string, arg1: any /*java.lang.Object*/): T;
    variable<T>(arg0: string, arg1: string): T;
    variables<T>(arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>): T;
    variables<T>(arg0: java.util.Map<string, any /*java.lang.Object*/>): T;
    variablesJson<T>(arg0: string): T;
  } // end GraphQlRequestActionBuilder
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  class GraphQlRequestActionBuilderBase<
    T,
    W
  > /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): T;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): T;
    checkIf(
      arg0: BiFunction<io.gatling.http.response.Response, io.gatling.javaapi.core.Session, boolean | null>
    ): any; /*io.gatling.javaapi.graphql.GraphQlRequestActionBuilderBase$Condition*/
    checkIf(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
    ): any; /*io.gatling.javaapi.graphql.GraphQlRequestActionBuilderBase$Condition*/
    checkIf(arg0: string): any; /*io.gatling.javaapi.graphql.GraphQlRequestActionBuilderBase$Condition*/
    credentials(arg0: io.gatling.javaapi.http.Credentials): T;
    disableCors(): T;
    endpoint(arg0: Func<io.gatling.javaapi.core.Session, string>): T;
    endpoint(arg0: string): T;
    equals(arg0: any /*java.lang.Object*/): boolean;
    header(arg0: any /*java.lang.CharSequence*/, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    header(arg0: any /*java.lang.CharSequence*/, arg1: string): T;
    headers(arg0: java.util.Map<any /*java.lang.CharSequence*/, string>): T;
    ignoreProtocolChecks(): T;
    notSilent(): T;
    postCheck(arg0: Func<io.gatling.javaapi.core.Session, io.gatling.javaapi.core.Session>): T;
    requestName(arg0: Func<io.gatling.javaapi.core.Session, string>): T;
    requestName(arg0: string): T;
    requestTimeout(arg0: java.time.Duration): T;
    silent(): T;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
    variable(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): T;
    variable(arg0: string, arg1: any /*java.lang.Object*/): T;
    variable(arg0: string, arg1: string): T;
    variables(arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>): T;
    variables(arg0: java.util.Map<string, any /*java.lang.Object*/>): T;
    variablesJson(arg0: string): T;
  } // end GraphQlRequestActionBuilderBase
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  class GraphQlWs /* extends java.lang.Object*/ {
    readonly data: GraphQlJsonScope;
    readonly errors: GraphQlJsonScope;
    readonly extensions: GraphQlJsonScope;
    checkNext(): GraphQlWsNextCheck;
    checkNext(arg0: string): GraphQlWsNextCheck;
    close(): io.gatling.javaapi.core.ActionBuilder;
    connect(): GraphQlWsConnectActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    subscribe(arg0: string): GraphQlWsSubscribeActionBuilder;
    subscribeFile(arg0: string): GraphQlWsSubscribeActionBuilder;
    toString(): string;
    unsubscribe(arg0: string): GraphQlWsUnsubscribeActionBuilder;
  } // end GraphQlWs
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  class GraphQlWsConnectActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    ackTimeout(arg0: java.time.Duration): GraphQlWsConnectActionBuilder;
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    connectionInitPayload(
      arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>
    ): GraphQlWsConnectActionBuilder;
    connectionInitPayload(arg0: java.util.Map<string, any /*java.lang.Object*/>): GraphQlWsConnectActionBuilder;
    connectionInitPayload(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): GraphQlWsConnectActionBuilder;
    connectionInitPayload(arg0: string, arg1: any /*java.lang.Object*/): GraphQlWsConnectActionBuilder;
    connectionInitPayload(arg0: string, arg1: string): GraphQlWsConnectActionBuilder;
    connectionInitPayloadJson(arg0: string): GraphQlWsConnectActionBuilder;
    endpoint(arg0: Func<io.gatling.javaapi.core.Session, string>): GraphQlWsConnectActionBuilder;
    endpoint(arg0: string): GraphQlWsConnectActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    requestName(arg0: Func<io.gatling.javaapi.core.Session, string>): GraphQlWsConnectActionBuilder;
    requestName(arg0: string): GraphQlWsConnectActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end GraphQlWsConnectActionBuilder
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  class GraphQlWsNextCheck /* extends java.lang.Object*/ {
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): GraphQlWsNextCheck;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): GraphQlWsNextCheck;
    equals(arg0: any /*java.lang.Object*/): boolean;
    postCheck(arg0: Func<io.gatling.javaapi.core.Session, io.gatling.javaapi.core.Session>): GraphQlWsNextCheck;
    silent(): GraphQlWsNextCheck;
    toString(): string;
  } // end GraphQlWsNextCheck
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  class GraphQlWsSubscribeActionBuilder$Await /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(...arg0: GraphQlWsNextCheck[]): GraphQlWsSubscribeActionBuilder;
    on(arg0: java.util.List<GraphQlWsNextCheck>): GraphQlWsSubscribeActionBuilder;
    toString(): string;
  } // end GraphQlWsSubscribeActionBuilder$Await
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  class GraphQlWsSubscribeActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    await(arg0: java.time.Duration): GraphQlWsSubscribeActionBuilder$Await;
    awaitNext(arg0: java.time.Duration, arg1: int): GraphQlWsSubscribeActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    operationName(arg0: string): GraphQlWsSubscribeActionBuilder;
    requestName(arg0: Func<io.gatling.javaapi.core.Session, string>): GraphQlWsSubscribeActionBuilder;
    requestName(arg0: string): GraphQlWsSubscribeActionBuilder;
    subscriptionName(arg0: string): GraphQlWsSubscribeActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
    variable(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): GraphQlWsSubscribeActionBuilder;
    variable(arg0: string, arg1: any /*java.lang.Object*/): GraphQlWsSubscribeActionBuilder;
    variable(arg0: string, arg1: string): GraphQlWsSubscribeActionBuilder;
    variables(
      arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>
    ): GraphQlWsSubscribeActionBuilder;
    variables(arg0: java.util.Map<string, any /*java.lang.Object*/>): GraphQlWsSubscribeActionBuilder;
    variablesJson(arg0: string): GraphQlWsSubscribeActionBuilder;
  } // end GraphQlWsSubscribeActionBuilder
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  class GraphQlWsUnsubscribeActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    requestName(arg0: Func<io.gatling.javaapi.core.Session, string>): GraphQlWsUnsubscribeActionBuilder;
    requestName(arg0: string): GraphQlWsUnsubscribeActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end GraphQlWsUnsubscribeActionBuilder
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.graphql {
  interface GraphQlOperationNaming {
    (arg0: io.gatling.javaapi.graphql.GraphQlDocument): string;
  } // end GraphQlOperationNaming
} // end namespace io.gatling.javaapi.graphql
declare namespace io.gatling.javaapi.grpc {
  /* enum */ class GrpcDsl$MessageResponseTimePolicy /* extends java.lang.Enum<any>*/ {
    // FromStreamStart:GrpcDsl$MessageResponseTimePolicy;
    // FromLastMessageSent:GrpcDsl$MessageResponseTimePolicy;
    // FromLastMessageReceived:GrpcDsl$MessageResponseTimePolicy;

    compareTo<E>(arg0: E): int;
    describeConstable(): java.util.Optional<any /*java.lang.Enum$EnumDesc*/>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    getDeclaringClass<E>(): java.lang.Class<E>;
    name(): string;
    ordinal(): int;
    toString(): string;
  } // end GrpcDsl$MessageResponseTimePolicy
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class Grpc /* extends java.lang.Object*/ {
    bidiStream<ReqT, RespT>(
      arg0: any /*io.grpc.MethodDescriptor*/
    ): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    bidiStream<ReqT, RespT>(
      arg0: any /*io.grpc.MethodDescriptor*/,
      arg1: string
    ): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    clientStream<ReqT, RespT>(arg0: any /*io.grpc.MethodDescriptor*/): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    clientStream<ReqT, RespT>(
      arg0: any /*io.grpc.MethodDescriptor*/,
      arg1: string
    ): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    serverStream<ReqT, RespT>(arg0: any /*io.grpc.MethodDescriptor*/): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    serverStream<ReqT, RespT>(
      arg0: any /*io.grpc.MethodDescriptor*/,
      arg1: string
    ): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    toString(): string;
    unary<ReqT, RespT>(arg0: any /*io.grpc.MethodDescriptor*/): GrpcUnaryServiceBuilder<ReqT, RespT>;
  } // end Grpc
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class GrpcBidiStreamAwaitStreamEndActionBuilder<
    ReqT,
    RespT
  > /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end GrpcBidiStreamAwaitStreamEndActionBuilder
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class GrpcBidirectionalStreamingServiceBuilder<
    ReqT,
    RespT
  > /* extends java.lang.Object implements GrpcHeaders<ReqT, RespT>*/ {
    asciiHeader<B>(arg0: string): GrpcHeaders$Value<B, string>;
    asciiHeaders<B>(arg0: java.util.Map<string, string>): B;
    awaitStreamEnd(): GrpcBidiStreamAwaitStreamEndActionBuilder<ReqT, RespT>;
    awaitStreamEnd(
      arg0: BiFunction<
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session
      >
    ): GrpcBidiStreamAwaitStreamEndActionBuilder<ReqT, RespT>;
    awaitStreamEndAndProcessUnmatchedMessages(
      arg0: BiFunction<
        java.util.List<any /*io.gatling.grpc.action.GrpcInboundMessage*/>,
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session
      >
    ): GrpcBidiStreamAwaitStreamEndActionBuilder<ReqT, RespT>;
    awaitStreamEndAndProcessUnmatchedMessages(
      arg0: GrpcProcessMessagesAndReconcile<RespT>
    ): GrpcBidiStreamAwaitStreamEndActionBuilder<ReqT, RespT>;
    binaryHeader<B>(arg0: string): GrpcHeaders$Value<B, bytearray>;
    binaryHeaders<B>(arg0: java.util.Map<string, bytearray>): B;
    callCredentials(
      arg0: Func<io.gatling.javaapi.core.Session, io.grpc.CallCredentials>
    ): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    callCredentials(arg0: io.grpc.CallCredentials): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    callCredentials(arg0: string): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    cancel(): io.gatling.javaapi.core.ActionBuilder;
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    check(
      arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>
    ): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    checkIf(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
    ): GrpcUntypedCondition<GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>>;
    checkIf(arg0: string): GrpcUntypedCondition<GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>>;
    deadlineAfter(arg0: java.time.Duration): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    deadlineAfter(arg0: long): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    halfClose(): io.gatling.javaapi.core.ActionBuilder;
    header<B, T>(arg0: io.grpc.Metadata$Key<T>): GrpcHeaders$Value<B, T>;
    messageRequestName(
      arg0: Func<io.gatling.javaapi.core.Session, string>
    ): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    messageRequestName(arg0: string): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    messageResponseTimePolicy(
      arg0: GrpcDsl$MessageResponseTimePolicy
    ): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    messageResponseTimePolicy(
      arg0: any /*io.gatling.javaapi.grpc.GrpcDsl$MessageResponseTimePolicy$InitialTimestampFunction*/
    ): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    processUnmatchedMessages(
      arg0: BiFunction<
        java.util.List<any /*io.gatling.grpc.action.GrpcInboundMessage*/>,
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session
      >
    ): io.gatling.javaapi.core.ActionBuilder;
    send(arg0: Func<io.gatling.javaapi.core.Session, ReqT>): io.gatling.javaapi.core.ActionBuilder;
    send(arg0: ReqT): io.gatling.javaapi.core.ActionBuilder;
    serverConfiguration(arg0: string): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    start(): io.gatling.javaapi.core.ActionBuilder;
    streamName(arg0: string): GrpcBidirectionalStreamingServiceBuilder<ReqT, RespT>;
    toString(): string;
  } // end GrpcBidirectionalStreamingServiceBuilder
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class GrpcClientStreamAwaitStreamEndActionBuilder<
    ReqT,
    RespT
  > /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end GrpcClientStreamAwaitStreamEndActionBuilder
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class GrpcClientStreamingServiceBuilder<
    ReqT,
    RespT
  > /* extends java.lang.Object implements GrpcHeaders<ReqT, RespT>*/ {
    asciiHeader<B>(arg0: string): GrpcHeaders$Value<B, string>;
    asciiHeaders<B>(arg0: java.util.Map<string, string>): B;
    awaitStreamEnd(): GrpcClientStreamAwaitStreamEndActionBuilder<ReqT, RespT>;
    awaitStreamEnd(
      arg0: BiFunction<
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session
      >
    ): GrpcClientStreamAwaitStreamEndActionBuilder<ReqT, RespT>;
    binaryHeader<B>(arg0: string): GrpcHeaders$Value<B, bytearray>;
    binaryHeaders<B>(arg0: java.util.Map<string, bytearray>): B;
    callCredentials(
      arg0: Func<io.gatling.javaapi.core.Session, io.grpc.CallCredentials>
    ): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    callCredentials(arg0: io.grpc.CallCredentials): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    callCredentials(arg0: string): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    cancel(): io.gatling.javaapi.core.ActionBuilder;
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    checkIf(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
    ): GrpcUntypedCondition<GrpcClientStreamingServiceBuilder<ReqT, RespT>>;
    checkIf(arg0: string): GrpcUntypedCondition<GrpcClientStreamingServiceBuilder<ReqT, RespT>>;
    deadlineAfter(arg0: java.time.Duration): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    deadlineAfter(arg0: long): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    halfClose(): io.gatling.javaapi.core.ActionBuilder;
    header<B, T>(arg0: io.grpc.Metadata$Key<T>): GrpcHeaders$Value<B, T>;
    messageRequestName(
      arg0: Func<io.gatling.javaapi.core.Session, string>
    ): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    messageRequestName(arg0: string): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    messageResponseTimePolicy(arg0: GrpcDsl$MessageResponseTimePolicy): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    messageResponseTimePolicy(
      arg0: any /*io.gatling.javaapi.grpc.GrpcDsl$MessageResponseTimePolicy$InitialTimestampFunction*/
    ): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    send(arg0: Func<io.gatling.javaapi.core.Session, ReqT>): io.gatling.javaapi.core.ActionBuilder;
    send(arg0: ReqT): io.gatling.javaapi.core.ActionBuilder;
    serverConfiguration(arg0: string): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    start(): io.gatling.javaapi.core.ActionBuilder;
    streamName(arg0: string): GrpcClientStreamingServiceBuilder<ReqT, RespT>;
    toString(): string;
  } // end GrpcClientStreamingServiceBuilder
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class GrpcDsl /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end GrpcDsl
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class GrpcHeaders$Value<B, V> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
    value(arg0: Func<io.gatling.javaapi.core.Session, V>): B;
    value(arg0: V): B;
    valueEL(arg0: string): B;
  } // end GrpcHeaders$Value
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class GrpcProtocolBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ProtocolBuilder*/ {
    asScala(): any; /*io.gatling.grpc.protocol.GrpcProtocolBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    protocol(): any; /*io.gatling.core.protocol.Protocol*/
    serverConfiguration(arg0: string): GrpcServerConfigurationBuilder;
    serverConfigurations(...arg0: GrpcServerConfigurationBuilder[]): GrpcProtocolBuilder;
    serverConfigurations(arg0: java.util.List<GrpcServerConfigurationBuilder>): GrpcProtocolBuilder;
    toString(): string;
  } // end GrpcProtocolBuilder
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class GrpcServerConfigurationBuilder /* extends java.lang.Object implements GrpcHeaders<any, any>*/ {
    asScala(): any; /*io.gatling.grpc.protocol.GrpcServerConfigurationBuilder*/
    asciiHeader<B>(arg0: string): GrpcHeaders$Value<B, string>;
    asciiHeaders<B>(arg0: java.util.Map<string, string>): B;
    binaryHeader<B>(arg0: string): GrpcHeaders$Value<B, bytearray>;
    binaryHeaders<B>(arg0: java.util.Map<string, bytearray>): B;
    callCredentials(
      arg0: Func<io.gatling.javaapi.core.Session, io.grpc.CallCredentials>
    ): GrpcServerConfigurationBuilder;
    callCredentials(arg0: io.grpc.CallCredentials): GrpcServerConfigurationBuilder;
    callCredentials(arg0: string): GrpcServerConfigurationBuilder;
    channelCredentials(
      arg0: Func<io.gatling.javaapi.core.Session, io.grpc.ChannelCredentials>
    ): GrpcServerConfigurationBuilder;
    channelCredentials(arg0: io.grpc.ChannelCredentials): GrpcServerConfigurationBuilder;
    channelCredentials(arg0: string): GrpcServerConfigurationBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    forAddress(arg0: string, arg1: int): GrpcServerConfigurationBuilder;
    forTarget(arg0: string): GrpcServerConfigurationBuilder;
    header<B, T>(arg0: io.grpc.Metadata$Key<T>): GrpcHeaders$Value<B, T>;
    overrideAuthority(arg0: string): GrpcServerConfigurationBuilder;
    shareChannel(): GrpcServerConfigurationBuilder;
    shareSslContext(): GrpcServerConfigurationBuilder;
    toString(): string;
    unmatchedInboundMessageBufferSize(arg0: int): GrpcServerConfigurationBuilder;
    useChannelPool(arg0: int): GrpcServerConfigurationBuilder;
    useCustomCertificateTrustManager(arg0: string): GrpcServerConfigurationBuilder;
    useCustomLoadBalancingPolicy(arg0: string): GrpcServerConfigurationBuilder;
    useCustomLoadBalancingPolicy(arg0: string, arg1: string): GrpcServerConfigurationBuilder;
    useInsecureTrustManager(): GrpcServerConfigurationBuilder;
    usePickFirstLoadBalancingPolicy(): GrpcServerConfigurationBuilder;
    usePickRandomLoadBalancingPolicy(): GrpcServerConfigurationBuilder;
    usePlaintext(): GrpcServerConfigurationBuilder;
    useRoundRobinLoadBalancingPolicy(): GrpcServerConfigurationBuilder;
    useStandardTrustManager(): GrpcServerConfigurationBuilder;
  } // end GrpcServerConfigurationBuilder
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class GrpcServerStreamAwaitStreamEndActionBuilder<
    ReqT,
    RespT
  > /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end GrpcServerStreamAwaitStreamEndActionBuilder
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class GrpcServerStreamStreamSendActionBuilder<
    ReqT,
    RespT
  > /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end GrpcServerStreamStreamSendActionBuilder
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class GrpcServerStreamingServiceBuilder<
    ReqT,
    RespT
  > /* extends java.lang.Object implements GrpcHeaders<ReqT, RespT>*/ {
    asciiHeader<B>(arg0: string): GrpcHeaders$Value<B, string>;
    asciiHeaders<B>(arg0: java.util.Map<string, string>): B;
    awaitStreamEnd(): GrpcServerStreamAwaitStreamEndActionBuilder<ReqT, RespT>;
    awaitStreamEnd(
      arg0: BiFunction<
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session
      >
    ): GrpcServerStreamAwaitStreamEndActionBuilder<ReqT, RespT>;
    awaitStreamEndAndProcessUnmatchedMessages(
      arg0: BiFunction<
        java.util.List<any /*io.gatling.grpc.action.GrpcInboundMessage*/>,
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session
      >
    ): GrpcServerStreamAwaitStreamEndActionBuilder<ReqT, RespT>;
    awaitStreamEndAndProcessUnmatchedMessages(
      arg0: GrpcProcessMessagesAndReconcile<RespT>
    ): GrpcServerStreamAwaitStreamEndActionBuilder<ReqT, RespT>;
    binaryHeader<B>(arg0: string): GrpcHeaders$Value<B, bytearray>;
    binaryHeaders<B>(arg0: java.util.Map<string, bytearray>): B;
    callCredentials(
      arg0: Func<io.gatling.javaapi.core.Session, io.grpc.CallCredentials>
    ): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    callCredentials(arg0: io.grpc.CallCredentials): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    callCredentials(arg0: string): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    cancel(): io.gatling.javaapi.core.ActionBuilder;
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    checkIf(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
    ): GrpcUntypedCondition<GrpcServerStreamingServiceBuilder<ReqT, RespT>>;
    checkIf(arg0: string): GrpcUntypedCondition<GrpcServerStreamingServiceBuilder<ReqT, RespT>>;
    deadlineAfter(arg0: java.time.Duration): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    deadlineAfter(arg0: long): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    header<B, T>(arg0: io.grpc.Metadata$Key<T>): GrpcHeaders$Value<B, T>;
    messageRequestName(
      arg0: Func<io.gatling.javaapi.core.Session, string>
    ): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    messageRequestName(arg0: string): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    messageResponseTimePolicy(arg0: GrpcDsl$MessageResponseTimePolicy): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    messageResponseTimePolicy(
      arg0: any /*io.gatling.javaapi.grpc.GrpcDsl$MessageResponseTimePolicy$InitialTimestampFunction*/
    ): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    processUnmatchedMessages(
      arg0: BiFunction<
        java.util.List<any /*io.gatling.grpc.action.GrpcInboundMessage*/>,
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session
      >
    ): io.gatling.javaapi.core.ActionBuilder;
    send(arg0: Func<io.gatling.javaapi.core.Session, ReqT>): GrpcServerStreamStreamSendActionBuilder<ReqT, RespT>;
    send(arg0: ReqT): GrpcServerStreamStreamSendActionBuilder<ReqT, RespT>;
    serverConfiguration(arg0: string): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    streamName(arg0: string): GrpcServerStreamingServiceBuilder<ReqT, RespT>;
    toString(): string;
  } // end GrpcServerStreamingServiceBuilder
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class GrpcUnaryActionBuilder<
    ReqT,
    RespT
  > /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder, GrpcHeaders<ReqT, RespT>*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    asciiHeader<B>(arg0: string): GrpcHeaders$Value<B, string>;
    asciiHeaders<B>(arg0: java.util.Map<string, string>): B;
    binaryHeader<B>(arg0: string): GrpcHeaders$Value<B, bytearray>;
    binaryHeaders<B>(arg0: java.util.Map<string, bytearray>): B;
    callCredentials(
      arg0: Func<io.gatling.javaapi.core.Session, io.grpc.CallCredentials>
    ): GrpcUnaryActionBuilder<ReqT, RespT>;
    callCredentials(arg0: io.grpc.CallCredentials): GrpcUnaryActionBuilder<ReqT, RespT>;
    callCredentials(arg0: string): GrpcUnaryActionBuilder<ReqT, RespT>;
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): GrpcUnaryActionBuilder<ReqT, RespT>;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): GrpcUnaryActionBuilder<ReqT, RespT>;
    checkIf(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
    ): GrpcUntypedCondition<GrpcUnaryActionBuilder<ReqT, RespT>>;
    checkIf(arg0: string): GrpcUntypedCondition<GrpcUnaryActionBuilder<ReqT, RespT>>;
    deadlineAfter(arg0: java.time.Duration): GrpcUnaryActionBuilder<ReqT, RespT>;
    deadlineAfter(arg0: long): GrpcUnaryActionBuilder<ReqT, RespT>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    header<B, T>(arg0: io.grpc.Metadata$Key<T>): GrpcHeaders$Value<B, T>;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end GrpcUnaryActionBuilder
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class GrpcUnaryServiceBuilder<ReqT, RespT> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    send(arg0: Func<io.gatling.javaapi.core.Session, ReqT>): GrpcUnaryActionBuilder<ReqT, RespT>;
    send(arg0: ReqT): GrpcUnaryActionBuilder<ReqT, RespT>;
    serverConfiguration(arg0: string): GrpcUnaryServiceBuilder<ReqT, RespT>;
    toString(): string;
  } // end GrpcUnaryServiceBuilder
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  class GrpcUntypedCondition<B> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(...arg0: io.gatling.javaapi.core.CheckBuilder[]): B;
    then(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): B;
    toString(): string;
  } // end GrpcUntypedCondition
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  interface GrpcHeaders<B, W> {
    asciiHeader(arg0: string): GrpcHeaders$Value<B, string>;
    asciiHeaders(arg0: java.util.Map<string, string>): B;
    binaryHeader(arg0: string): GrpcHeaders$Value<B, bytearray>;
    binaryHeaders(arg0: java.util.Map<string, bytearray>): B;
    header<T>(arg0: io.grpc.Metadata$Key<T>): GrpcHeaders$Value<B, T>;
  } // end GrpcHeaders
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.grpc {
  interface GrpcProcessMessagesAndReconcile<RespT> {
    (
      arg0: java.util.List<any /*io.gatling.grpc.action.GrpcInboundMessage*/>,
      arg1: io.gatling.javaapi.core.Session,
      arg2: io.gatling.javaapi.core.Session
    ): io.gatling.javaapi.core.Session;
  } // end GrpcProcessMessagesAndReconcile
} // end namespace io.gatling.javaapi.grpc
declare namespace io.gatling.javaapi.http {
  /* enum */ class Credentials /* extends java.lang.Enum<any>*/ {
    // OMIT:Credentials;
    // SAME_ORIGIN:Credentials;
    // INCLUDE:Credentials;

    compareTo<E>(arg0: E): int;
    describeConstable(): java.util.Optional<any /*java.lang.Enum$EnumDesc*/>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    getDeclaringClass<E>(): java.lang.Class<E>;
    name(): string;
    ordinal(): int;
    toString(): string;
  } // end Credentials
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class AddCookie /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.http.action.cookie.AddCookieDsl*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
    withDomain(arg0: string): AddCookie;
    withMaxAge(arg0: int): AddCookie;
    withPath(arg0: string): AddCookie;
    withSecure(arg0: boolean): AddCookie;
  } // end AddCookie
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class BodyPart /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.http.request.BodyPart*/
    charset(arg0: string): BodyPart;
    contentId(arg0: Func<io.gatling.javaapi.core.Session, string>): BodyPart;
    contentId(arg0: string): BodyPart;
    contentType(arg0: Func<io.gatling.javaapi.core.Session, string>): BodyPart;
    contentType(arg0: string): BodyPart;
    dispositionType(arg0: Func<io.gatling.javaapi.core.Session, string>): BodyPart;
    dispositionType(arg0: string): BodyPart;
    equals(arg0: any /*java.lang.Object*/): boolean;
    fileName(arg0: Func<io.gatling.javaapi.core.Session, string>): BodyPart;
    fileName(arg0: string): BodyPart;
    header(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): BodyPart;
    header(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): BodyPart;
    header(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): BodyPart;
    header(arg0: string, arg1: string): BodyPart;
    toString(): string;
    transferEncoding(arg0: string): BodyPart;
  } // end BodyPart
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class GetCookie /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.http.action.cookie.GetCookieDsl*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    saveAs(arg0: string): GetCookie;
    toString(): string;
    withDomain(arg0: Func<io.gatling.javaapi.core.Session, string>): GetCookie;
    withDomain(arg0: string): GetCookie;
    withPath(arg0: string): GetCookie;
    withSecure(arg0: boolean): GetCookie;
  } // end GetCookie
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class Http /* extends java.lang.Object*/ {
    delete(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpRequestActionBuilder;
    delete(arg0: string): HttpRequestActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    get(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpRequestActionBuilder;
    get(arg0: string): HttpRequestActionBuilder;
    head(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpRequestActionBuilder;
    head(arg0: string): HttpRequestActionBuilder;
    httpRequest(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): HttpRequestActionBuilder;
    httpRequest(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): HttpRequestActionBuilder;
    httpRequest(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): HttpRequestActionBuilder;
    httpRequest(arg0: string, arg1: string): HttpRequestActionBuilder;
    options(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpRequestActionBuilder;
    options(arg0: string): HttpRequestActionBuilder;
    patch(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpRequestActionBuilder;
    patch(arg0: string): HttpRequestActionBuilder;
    post(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpRequestActionBuilder;
    post(arg0: string): HttpRequestActionBuilder;
    put(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpRequestActionBuilder;
    put(arg0: string): HttpRequestActionBuilder;
    query(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpRequestActionBuilder;
    query(arg0: string): HttpRequestActionBuilder;
    toString(): string;
  } // end Http
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class HttpDsl /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end HttpDsl
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class HttpProtocolBuilder$TypedCondition /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(...arg0: io.gatling.javaapi.core.CheckBuilder[]): HttpProtocolBuilder;
    then(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): HttpProtocolBuilder;
    toString(): string;
  } // end HttpProtocolBuilder$TypedCondition
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class HttpProtocolBuilder$UntypedCondition /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(...arg0: io.gatling.javaapi.core.CheckBuilder[]): HttpProtocolBuilder;
    then(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): HttpProtocolBuilder;
    toString(): string;
  } // end HttpProtocolBuilder$UntypedCondition
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class HttpProtocolBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ProtocolBuilder*/ {
    acceptCharsetHeader(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    acceptCharsetHeader(arg0: string): HttpProtocolBuilder;
    acceptEncodingHeader(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    acceptEncodingHeader(arg0: string): HttpProtocolBuilder;
    acceptHeader(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    acceptHeader(arg0: string): HttpProtocolBuilder;
    acceptLanguageHeader(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    acceptLanguageHeader(arg0: string): HttpProtocolBuilder;
    asyncNameResolution(...arg0: string[]): HttpProtocolBuilder;
    asyncNameResolution(arg0: any /*java.net.InetSocketAddress*/[]): HttpProtocolBuilder;
    authorizationHeader(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    authorizationHeader(arg0: string): HttpProtocolBuilder;
    baseUrl(arg0: string): HttpProtocolBuilder;
    baseUrls(...arg0: string[]): HttpProtocolBuilder;
    baseUrls(arg0: java.util.List<string>): HttpProtocolBuilder;
    basicAuth(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): HttpProtocolBuilder;
    basicAuth(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): HttpProtocolBuilder;
    basicAuth(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    basicAuth(arg0: string, arg1: string): HttpProtocolBuilder;
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): HttpProtocolBuilder;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): HttpProtocolBuilder;
    checkIf(
      arg0: BiFunction<io.gatling.http.response.Response, io.gatling.javaapi.core.Session, boolean | null>
    ): HttpProtocolBuilder$TypedCondition;
    checkIf(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>): HttpProtocolBuilder$UntypedCondition;
    checkIf(arg0: string): HttpProtocolBuilder$UntypedCondition;
    connectionHeader(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    connectionHeader(arg0: string): HttpProtocolBuilder;
    contentTypeHeader(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    contentTypeHeader(arg0: string): HttpProtocolBuilder;
    credentials(arg0: Credentials): HttpProtocolBuilder;
    digestAuth(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): HttpProtocolBuilder;
    digestAuth(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): HttpProtocolBuilder;
    digestAuth(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    digestAuth(arg0: string, arg1: string): HttpProtocolBuilder;
    disableAutoOrigin(): HttpProtocolBuilder;
    disableAutoReferer(): HttpProtocolBuilder;
    disableCaching(): HttpProtocolBuilder;
    disableFollowRedirect(): HttpProtocolBuilder;
    disableUrlEncoding(): HttpProtocolBuilder;
    disableWarmUp(): HttpProtocolBuilder;
    doNotTrackHeader(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    doNotTrackHeader(arg0: string): HttpProtocolBuilder;
    enableCors(): HttpProtocolBuilder;
    enableHttp2(): HttpProtocolBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    header(
      arg0: any /*java.lang.CharSequence*/,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): HttpProtocolBuilder;
    header(arg0: any /*java.lang.CharSequence*/, arg1: string): HttpProtocolBuilder;
    headers(arg0: java.util.Map<any /*java.lang.CharSequence*/, string>): HttpProtocolBuilder;
    hostNameAliases(arg0: java.util.Map<string, java.util.List<string>>): HttpProtocolBuilder;
    http2ConnectionWindowSize(arg0: int): HttpProtocolBuilder;
    http2PriorKnowledge(arg0: java.util.Map<string, boolean | null>): HttpProtocolBuilder;
    http2StreamWindowSize(arg0: int): HttpProtocolBuilder;
    inferHtmlResources(): HttpProtocolBuilder;
    inferHtmlResources(arg0: io.gatling.javaapi.core.Filter$AllowList): HttpProtocolBuilder;
    inferHtmlResources(
      arg0: io.gatling.javaapi.core.Filter$AllowList,
      arg1: io.gatling.javaapi.core.Filter$DenyList
    ): HttpProtocolBuilder;
    inferHtmlResources(arg0: io.gatling.javaapi.core.Filter$DenyList): HttpProtocolBuilder;
    localAddress(arg0: string): HttpProtocolBuilder;
    localAddresses(...arg0: string[]): HttpProtocolBuilder;
    localAddresses(arg0: java.util.List<string>): HttpProtocolBuilder;
    maxConnectionsPerHost(arg0: int): HttpProtocolBuilder;
    maxRedirects(arg0: int): HttpProtocolBuilder;
    nameInferredHtmlResources(arg0: Func<any /*io.gatling.http.client.uri.Uri*/, string>): HttpProtocolBuilder;
    nameInferredHtmlResourcesAfterAbsoluteUrl(): HttpProtocolBuilder;
    nameInferredHtmlResourcesAfterLastPathElement(): HttpProtocolBuilder;
    nameInferredHtmlResourcesAfterPath(): HttpProtocolBuilder;
    nameInferredHtmlResourcesAfterRelativeUrl(): HttpProtocolBuilder;
    nameInferredHtmlResourcesAfterUrlTail(): HttpProtocolBuilder;
    noProxyFor(...arg0: string[]): HttpProtocolBuilder;
    originHeader(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    originHeader(arg0: string): HttpProtocolBuilder;
    perUserKeyManagerFactory(arg0: Func<long | null, any /*javax.net.ssl.KeyManagerFactory*/>): HttpProtocolBuilder;
    perUserKeyManagerFactory(arg0: string): HttpProtocolBuilder;
    perUserKeyManagerFactory(arg0: string, arg1: string): HttpProtocolBuilder;
    perUserNameResolution(): HttpProtocolBuilder;
    postCheck(arg0: Func<io.gatling.javaapi.core.Session, io.gatling.javaapi.core.Session>): HttpProtocolBuilder;
    protocol(): any; /*io.gatling.core.protocol.Protocol*/
    proxy(arg0: Proxy): HttpProtocolBuilder;
    proxyProtocolSourceIpV4Address(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    proxyProtocolSourceIpV4Address(arg0: string): HttpProtocolBuilder;
    proxyProtocolSourceIpV6Address(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    proxyProtocolSourceIpV6Address(arg0: string): HttpProtocolBuilder;
    redirectNamingStrategy(
      arg0: any /*io.gatling.javaapi.http.HttpProtocolBuilder$RedirectNamingStrategy*/
    ): HttpProtocolBuilder;
    shareConnections(): HttpProtocolBuilder;
    sign(
      arg0: BiFunction<io.gatling.http.client.Request, io.gatling.javaapi.core.Session, io.gatling.http.client.Request>
    ): HttpProtocolBuilder;
    sign(arg0: Func<io.gatling.http.client.Request, io.gatling.http.client.Request>): HttpProtocolBuilder;
    signWithOAuth1(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: Func<io.gatling.javaapi.core.Session, string>,
      arg3: Func<io.gatling.javaapi.core.Session, string>
    ): HttpProtocolBuilder;
    signWithOAuth1(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: Func<io.gatling.javaapi.core.Session, string>,
      arg3: Func<io.gatling.javaapi.core.Session, string>,
      arg4: boolean
    ): HttpProtocolBuilder;
    signWithOAuth1(arg0: string, arg1: string, arg2: string, arg3: string): HttpProtocolBuilder;
    signWithOAuth1(arg0: string, arg1: string, arg2: string, arg3: string, arg4: boolean): HttpProtocolBuilder;
    silentResources(): HttpProtocolBuilder;
    silentUri(arg0: string): HttpProtocolBuilder;
    sseSetCheckBuffer(arg0: int, arg1: java.time.Duration): HttpProtocolBuilder;
    sseUnmatchedInboundMessageBufferSize(arg0: int): HttpProtocolBuilder;
    strict302Handling(): HttpProtocolBuilder;
    toString(): string;
    transformResponse(
      arg0: BiFunction<
        io.gatling.http.response.Response,
        io.gatling.javaapi.core.Session,
        io.gatling.http.response.Response
      >
    ): HttpProtocolBuilder;
    upgradeInsecureRequestsHeader(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    upgradeInsecureRequestsHeader(arg0: string): HttpProtocolBuilder;
    useAllLocalAddresses(): HttpProtocolBuilder;
    useAllLocalAddressesMatching(...arg0: string[]): HttpProtocolBuilder;
    userAgentHeader(arg0: Func<io.gatling.javaapi.core.Session, string>): HttpProtocolBuilder;
    userAgentHeader(arg0: string): HttpProtocolBuilder;
    warmUp(arg0: string): HttpProtocolBuilder;
    wsAutoReplySocketIo4(): HttpProtocolBuilder;
    wsAutoReplyTextFrame(arg0: Func<string, string>): HttpProtocolBuilder;
    wsBaseUrl(arg0: string): HttpProtocolBuilder;
    wsBaseUrls(...arg0: string[]): HttpProtocolBuilder;
    wsBaseUrls(arg0: java.util.List<string>): HttpProtocolBuilder;
    wsMaxReconnects(arg0: int): HttpProtocolBuilder;
    wsReconnect(): HttpProtocolBuilder;
    wsSetCheckBuffer(arg0: int, arg1: java.time.Duration): HttpProtocolBuilder;
    wsUnmatchedInboundMessageBufferSize(arg0: int): HttpProtocolBuilder;
  } // end HttpProtocolBuilder
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class HttpRequestActionBuilder /* extends RequestWithBodyActionBuilder<any, any>*/ {
    asFormUrlEncoded<T>(): T;
    asJson<T>(): T;
    asMultipartForm<T>(): T;
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    asXml<T>(): T;
    basicAuth<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    basicAuth<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    basicAuth<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    basicAuth<T>(arg0: string, arg1: string): T;
    body<T>(arg0: io.gatling.javaapi.core.Body): T;
    bodyPart<T>(arg0: BodyPart): T;
    bodyParts<T>(...arg0: BodyPart[]): T;
    bodyParts<T>(arg0: java.util.List<BodyPart>): T;
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): HttpRequestActionBuilder;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): HttpRequestActionBuilder;
    checkIf(
      arg0: BiFunction<io.gatling.http.response.Response, io.gatling.javaapi.core.Session, boolean | null>
    ): any; /*io.gatling.javaapi.http.HttpRequestActionBuilder$TypedCondition*/
    checkIf(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
    ): any; /*io.gatling.javaapi.http.HttpRequestActionBuilder$UntypedCondition*/
    checkIf(arg0: string): any; /*io.gatling.javaapi.http.HttpRequestActionBuilder$UntypedCondition*/
    credentials(arg0: Credentials): HttpRequestActionBuilder;
    digestAuth<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    digestAuth<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    digestAuth<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    digestAuth<T>(arg0: string, arg1: string): T;
    disableCors(): HttpRequestActionBuilder;
    disableFollowRedirect(): HttpRequestActionBuilder;
    disableUrlEncoding<T>(): T;
    enableFollowRedirect(): HttpRequestActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    form<T>(arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>): T;
    form<T>(arg0: string): T;
    formParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): T;
    formParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: any /*java.lang.Object*/): T;
    formParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    formParam<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): T;
    formParam<T>(arg0: string, arg1: any /*java.lang.Object*/): T;
    formParam<T>(arg0: string, arg1: string): T;
    formParamMap<T>(arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>): T;
    formParamMap<T>(arg0: java.util.Map<string, any /*java.lang.Object*/>): T;
    formParamSeq<T>(arg0: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.util.Map$Entry*/>>): T;
    formParamSeq<T>(arg0: java.util.List<any /*java.util.Map$Entry*/>): T;
    formUpload<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    formUpload<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    formUpload<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    formUpload<T>(arg0: string, arg1: string): T;
    header<T>(arg0: any /*java.lang.CharSequence*/, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    header<T>(arg0: any /*java.lang.CharSequence*/, arg1: string): T;
    headers<T>(arg0: java.util.Map<any /*java.lang.CharSequence*/, string>): T;
    ignoreProtocolAuth<T>(): T;
    ignoreProtocolChecks(): HttpRequestActionBuilder;
    ignoreProtocolHeaders<T>(): T;
    ignoreProtocolSignatureCalculators<T>(): T;
    multivaluedFormParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedFormParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: java.util.List<any /*java.lang.Object*/>
    ): T;
    multivaluedFormParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    multivaluedFormParam<T>(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedFormParam<T>(arg0: string, arg1: java.util.List<any /*java.lang.Object*/>): T;
    multivaluedFormParam<T>(arg0: string, arg1: string): T;
    multivaluedQueryParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedQueryParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: java.util.List<any /*java.lang.Object*/>
    ): T;
    multivaluedQueryParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    multivaluedQueryParam<T>(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedQueryParam<T>(arg0: string, arg1: java.util.List<any /*java.lang.Object*/>): T;
    multivaluedQueryParam<T>(arg0: string, arg1: string): T;
    notSilent(): HttpRequestActionBuilder;
    postCheck(arg0: Func<io.gatling.javaapi.core.Session, io.gatling.javaapi.core.Session>): HttpRequestActionBuilder;
    processRequestBody<T>(arg0: Func<io.gatling.javaapi.core.Body, io.gatling.javaapi.core.Body>): T;
    proxy<T>(arg0: Proxy): T;
    queryParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): T;
    queryParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: any /*java.lang.Object*/): T;
    queryParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    queryParam<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): T;
    queryParam<T>(arg0: string, arg1: any /*java.lang.Object*/): T;
    queryParam<T>(arg0: string, arg1: string): T;
    queryParamMap<T>(arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>): T;
    queryParamMap<T>(arg0: java.util.Map<string, any /*java.lang.Object*/>): T;
    queryParamMap<T>(arg0: string): T;
    queryParamSeq<T>(arg0: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.util.Map$Entry*/>>): T;
    queryParamSeq<T>(arg0: java.util.List<any /*java.util.Map$Entry*/>): T;
    queryParamSeq<T>(arg0: string): T;
    requestTimeout(arg0: int): HttpRequestActionBuilder;
    requestTimeout(arg0: java.time.Duration): HttpRequestActionBuilder;
    resources(...arg0: HttpRequestActionBuilder[]): HttpRequestActionBuilder;
    resources(arg0: java.util.List<HttpRequestActionBuilder>): HttpRequestActionBuilder;
    sign<T>(
      arg0: BiFunction<io.gatling.http.client.Request, io.gatling.javaapi.core.Session, io.gatling.http.client.Request>
    ): T;
    sign<T>(arg0: Func<io.gatling.http.client.Request, io.gatling.http.client.Request>): T;
    signWithOAuth1<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: Func<io.gatling.javaapi.core.Session, string>,
      arg3: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    signWithOAuth1<T>(arg0: string, arg1: string, arg2: string, arg3: string): T;
    silent(): HttpRequestActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
    transformResponse(
      arg0: BiFunction<
        io.gatling.http.response.Response,
        io.gatling.javaapi.core.Session,
        io.gatling.http.response.Response
      >
    ): HttpRequestActionBuilder;
  } // end HttpRequestActionBuilder
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class Polling$Every /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    exec(arg0: HttpRequestActionBuilder): io.gatling.javaapi.core.ActionBuilder;
    toString(): string;
  } // end Polling$Every
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class Polling /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    every(arg0: java.time.Duration): Polling$Every;
    every(arg0: long): Polling$Every;
    pollerName(arg0: string): Polling;
    stop(): io.gatling.javaapi.core.ActionBuilder;
    toString(): string;
  } // end Polling
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class Proxy /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.http.protocol.Proxy*/
    connectHeader(arg0: any /*java.lang.CharSequence*/, arg1: Func<io.gatling.javaapi.core.Session, string>): Proxy;
    connectHeader(arg0: any /*java.lang.CharSequence*/, arg1: string): Proxy;
    connectHeaders(arg0: java.util.Map<any /*java.lang.CharSequence*/, string>): Proxy;
    credentials(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): Proxy;
    credentials(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): Proxy;
    credentials(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): Proxy;
    credentials(arg0: string, arg1: string): Proxy;
    equals(arg0: any /*java.lang.Object*/): boolean;
    http(): Proxy;
    https(): Proxy;
    socks4(): Proxy;
    socks5(): Proxy;
    toString(): string;
  } // end Proxy
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class RequestActionBuilder<T, W> /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    basicAuth(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    basicAuth(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    basicAuth(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    basicAuth(arg0: string, arg1: string): T;
    digestAuth(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    digestAuth(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    digestAuth(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    digestAuth(arg0: string, arg1: string): T;
    disableUrlEncoding(): T;
    equals(arg0: any /*java.lang.Object*/): boolean;
    header(arg0: any /*java.lang.CharSequence*/, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    header(arg0: any /*java.lang.CharSequence*/, arg1: string): T;
    headers(arg0: java.util.Map<any /*java.lang.CharSequence*/, string>): T;
    ignoreProtocolAuth(): T;
    ignoreProtocolHeaders(): T;
    ignoreProtocolSignatureCalculators(): T;
    multivaluedQueryParam(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedQueryParam(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: java.util.List<any /*java.lang.Object*/>
    ): T;
    multivaluedQueryParam(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    multivaluedQueryParam(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedQueryParam(arg0: string, arg1: java.util.List<any /*java.lang.Object*/>): T;
    multivaluedQueryParam(arg0: string, arg1: string): T;
    proxy(arg0: Proxy): T;
    queryParam(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): T;
    queryParam(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: any /*java.lang.Object*/): T;
    queryParam(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    queryParam(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): T;
    queryParam(arg0: string, arg1: any /*java.lang.Object*/): T;
    queryParam(arg0: string, arg1: string): T;
    queryParamMap(arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>): T;
    queryParamMap(arg0: java.util.Map<string, any /*java.lang.Object*/>): T;
    queryParamMap(arg0: string): T;
    queryParamSeq(arg0: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.util.Map$Entry*/>>): T;
    queryParamSeq(arg0: java.util.List<any /*java.util.Map$Entry*/>): T;
    queryParamSeq(arg0: string): T;
    sign(
      arg0: BiFunction<io.gatling.http.client.Request, io.gatling.javaapi.core.Session, io.gatling.http.client.Request>
    ): T;
    sign(arg0: Func<io.gatling.http.client.Request, io.gatling.http.client.Request>): T;
    signWithOAuth1(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: Func<io.gatling.javaapi.core.Session, string>,
      arg3: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    signWithOAuth1(arg0: string, arg1: string, arg2: string, arg3: string): T;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end RequestActionBuilder
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class RequestWithBodyActionBuilder<T, W> /* extends RequestActionBuilder<T, W>*/ {
    asFormUrlEncoded(): T;
    asJson(): T;
    asMultipartForm(): T;
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    asXml(): T;
    basicAuth(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    basicAuth(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    basicAuth(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    basicAuth(arg0: string, arg1: string): T;
    body(arg0: io.gatling.javaapi.core.Body): T;
    bodyPart(arg0: BodyPart): T;
    bodyParts(...arg0: BodyPart[]): T;
    bodyParts(arg0: java.util.List<BodyPart>): T;
    digestAuth(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    digestAuth(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    digestAuth(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    digestAuth(arg0: string, arg1: string): T;
    disableUrlEncoding(): T;
    equals(arg0: any /*java.lang.Object*/): boolean;
    form(arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>): T;
    form(arg0: string): T;
    formParam(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): T;
    formParam(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: any /*java.lang.Object*/): T;
    formParam(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    formParam(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): T;
    formParam(arg0: string, arg1: any /*java.lang.Object*/): T;
    formParam(arg0: string, arg1: string): T;
    formParamMap(arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>): T;
    formParamMap(arg0: java.util.Map<string, any /*java.lang.Object*/>): T;
    formParamSeq(arg0: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.util.Map$Entry*/>>): T;
    formParamSeq(arg0: java.util.List<any /*java.util.Map$Entry*/>): T;
    formUpload(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    formUpload(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    formUpload(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    formUpload(arg0: string, arg1: string): T;
    header(arg0: any /*java.lang.CharSequence*/, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    header(arg0: any /*java.lang.CharSequence*/, arg1: string): T;
    headers(arg0: java.util.Map<any /*java.lang.CharSequence*/, string>): T;
    ignoreProtocolAuth(): T;
    ignoreProtocolHeaders(): T;
    ignoreProtocolSignatureCalculators(): T;
    multivaluedFormParam(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedFormParam(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: java.util.List<any /*java.lang.Object*/>
    ): T;
    multivaluedFormParam(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    multivaluedFormParam(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedFormParam(arg0: string, arg1: java.util.List<any /*java.lang.Object*/>): T;
    multivaluedFormParam(arg0: string, arg1: string): T;
    multivaluedQueryParam(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedQueryParam(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: java.util.List<any /*java.lang.Object*/>
    ): T;
    multivaluedQueryParam(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    multivaluedQueryParam(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedQueryParam(arg0: string, arg1: java.util.List<any /*java.lang.Object*/>): T;
    multivaluedQueryParam(arg0: string, arg1: string): T;
    processRequestBody(arg0: Func<io.gatling.javaapi.core.Body, io.gatling.javaapi.core.Body>): T;
    proxy(arg0: Proxy): T;
    queryParam(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): T;
    queryParam(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: any /*java.lang.Object*/): T;
    queryParam(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    queryParam(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): T;
    queryParam(arg0: string, arg1: any /*java.lang.Object*/): T;
    queryParam(arg0: string, arg1: string): T;
    queryParamMap(arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>): T;
    queryParamMap(arg0: java.util.Map<string, any /*java.lang.Object*/>): T;
    queryParamMap(arg0: string): T;
    queryParamSeq(arg0: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.util.Map$Entry*/>>): T;
    queryParamSeq(arg0: java.util.List<any /*java.util.Map$Entry*/>): T;
    queryParamSeq(arg0: string): T;
    sign(
      arg0: BiFunction<io.gatling.http.client.Request, io.gatling.javaapi.core.Session, io.gatling.http.client.Request>
    ): T;
    sign(arg0: Func<io.gatling.http.client.Request, io.gatling.http.client.Request>): T;
    signWithOAuth1(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: Func<io.gatling.javaapi.core.Session, string>,
      arg3: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    signWithOAuth1(arg0: string, arg1: string, arg2: string, arg3: string): T;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end RequestWithBodyActionBuilder
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class Sse$Prefix /* extends java.lang.Object*/ {
    checkMessage(arg0: string): SseMessageCheck;
    equals(arg0: any /*java.lang.Object*/): boolean;
    processUnmatchedMessages(
      arg0: BiFunction<
        java.util.List<any /*io.gatling.http.action.sse.SseInboundMessage*/>,
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session
      >
    ): io.gatling.javaapi.core.ActionBuilder;
    processUnmatchedMessages(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: BiFunction<
        java.util.List<any /*io.gatling.http.action.sse.SseInboundMessage*/>,
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session
      >
    ): io.gatling.javaapi.core.ActionBuilder;
    processUnmatchedMessages(
      arg0: string,
      arg1: BiFunction<
        java.util.List<any /*io.gatling.http.action.sse.SseInboundMessage*/>,
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session
      >
    ): io.gatling.javaapi.core.ActionBuilder;
    toString(): string;
  } // end Sse$Prefix
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class Sse /* extends java.lang.Object*/ {
    close(): io.gatling.javaapi.core.ActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    get(arg0: Func<io.gatling.javaapi.core.Session, string>): SseConnectActionBuilder;
    get(arg0: string): SseConnectActionBuilder;
    post(arg0: Func<io.gatling.javaapi.core.Session, string>): SseConnectActionBuilder;
    post(arg0: string): SseConnectActionBuilder;
    setCheck(): SseSetCheckActionBuilder;
    sseName(arg0: Func<io.gatling.javaapi.core.Session, string>): Sse;
    sseName(arg0: string): Sse;
    toString(): string;
  } // end Sse
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class SseAwaitActionBuilder$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(...arg0: SseMessageCheck[]): T;
    on(arg0: java.util.List<SseMessageCheck>): T;
    toString(): string;
  } // end SseAwaitActionBuilder$On
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class SseConnectActionBuilder /* extends RequestWithBodyActionBuilder<any, any> implements SseAwaitActionBuilder<any, any>*/ {
    asFormUrlEncoded<T>(): T;
    asJson<T>(): T;
    asMultipartForm<T>(): T;
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    asXml<T>(): T;
    await<T>(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): SseAwaitActionBuilder$On<T>;
    await<T>(arg0: java.time.Duration): SseAwaitActionBuilder$On<T>;
    await<T>(arg0: long): SseAwaitActionBuilder$On<T>;
    await<T>(arg0: string): SseAwaitActionBuilder$On<T>;
    basicAuth<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    basicAuth<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    basicAuth<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    basicAuth<T>(arg0: string, arg1: string): T;
    body<T>(arg0: io.gatling.javaapi.core.Body): T;
    bodyPart<T>(arg0: BodyPart): T;
    bodyParts<T>(...arg0: BodyPart[]): T;
    bodyParts<T>(arg0: java.util.List<BodyPart>): T;
    digestAuth<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    digestAuth<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    digestAuth<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    digestAuth<T>(arg0: string, arg1: string): T;
    disableUrlEncoding<T>(): T;
    equals(arg0: any /*java.lang.Object*/): boolean;
    form<T>(arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>): T;
    form<T>(arg0: string): T;
    formParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): T;
    formParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: any /*java.lang.Object*/): T;
    formParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    formParam<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): T;
    formParam<T>(arg0: string, arg1: any /*java.lang.Object*/): T;
    formParam<T>(arg0: string, arg1: string): T;
    formParamMap<T>(arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>): T;
    formParamMap<T>(arg0: java.util.Map<string, any /*java.lang.Object*/>): T;
    formParamSeq<T>(arg0: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.util.Map$Entry*/>>): T;
    formParamSeq<T>(arg0: java.util.List<any /*java.util.Map$Entry*/>): T;
    formUpload<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    formUpload<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    formUpload<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    formUpload<T>(arg0: string, arg1: string): T;
    header<T>(arg0: any /*java.lang.CharSequence*/, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    header<T>(arg0: any /*java.lang.CharSequence*/, arg1: string): T;
    headers<T>(arg0: java.util.Map<any /*java.lang.CharSequence*/, string>): T;
    ignoreProtocolAuth<T>(): T;
    ignoreProtocolHeaders<T>(): T;
    ignoreProtocolSignatureCalculators<T>(): T;
    multivaluedFormParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedFormParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: java.util.List<any /*java.lang.Object*/>
    ): T;
    multivaluedFormParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    multivaluedFormParam<T>(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedFormParam<T>(arg0: string, arg1: java.util.List<any /*java.lang.Object*/>): T;
    multivaluedFormParam<T>(arg0: string, arg1: string): T;
    multivaluedQueryParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedQueryParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: java.util.List<any /*java.lang.Object*/>
    ): T;
    multivaluedQueryParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    multivaluedQueryParam<T>(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedQueryParam<T>(arg0: string, arg1: java.util.List<any /*java.lang.Object*/>): T;
    multivaluedQueryParam<T>(arg0: string, arg1: string): T;
    processRequestBody<T>(arg0: Func<io.gatling.javaapi.core.Body, io.gatling.javaapi.core.Body>): T;
    proxy<T>(arg0: Proxy): T;
    queryParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): T;
    queryParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: any /*java.lang.Object*/): T;
    queryParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    queryParam<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): T;
    queryParam<T>(arg0: string, arg1: any /*java.lang.Object*/): T;
    queryParam<T>(arg0: string, arg1: string): T;
    queryParamMap<T>(arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>): T;
    queryParamMap<T>(arg0: java.util.Map<string, any /*java.lang.Object*/>): T;
    queryParamMap<T>(arg0: string): T;
    queryParamSeq<T>(arg0: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.util.Map$Entry*/>>): T;
    queryParamSeq<T>(arg0: java.util.List<any /*java.util.Map$Entry*/>): T;
    queryParamSeq<T>(arg0: string): T;
    sign<T>(
      arg0: BiFunction<io.gatling.http.client.Request, io.gatling.javaapi.core.Session, io.gatling.http.client.Request>
    ): T;
    sign<T>(arg0: Func<io.gatling.http.client.Request, io.gatling.http.client.Request>): T;
    signWithOAuth1<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: Func<io.gatling.javaapi.core.Session, string>,
      arg3: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    signWithOAuth1<T>(arg0: string, arg1: string, arg2: string, arg3: string): T;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end SseConnectActionBuilder
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class SseMessageCheck$TypedCondition /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(...arg0: io.gatling.javaapi.core.CheckBuilder[]): SseMessageCheck;
    then(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): SseMessageCheck;
    toString(): string;
  } // end SseMessageCheck$TypedCondition
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class SseMessageCheck$UntypedCondition /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(...arg0: io.gatling.javaapi.core.CheckBuilder[]): SseMessageCheck;
    then(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): SseMessageCheck;
    toString(): string;
  } // end SseMessageCheck$UntypedCondition
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class SseMessageCheck /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.http.check.sse.SseMessageCheck*/
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): SseMessageCheck;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): SseMessageCheck;
    checkIf(arg0: BiFunction<string, io.gatling.javaapi.core.Session, boolean | null>): SseMessageCheck$TypedCondition;
    checkIf(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>): SseMessageCheck$UntypedCondition;
    checkIf(arg0: string): SseMessageCheck$UntypedCondition;
    equals(arg0: any /*java.lang.Object*/): boolean;
    matching(...arg0: io.gatling.javaapi.core.CheckBuilder[]): SseMessageCheck;
    matching(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): SseMessageCheck;
    postCheck(arg0: Func<io.gatling.javaapi.core.Session, io.gatling.javaapi.core.Session>): SseMessageCheck;
    toString(): string;
  } // end SseMessageCheck
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class SseSetCheckActionBuilder /* extends java.lang.Object implements SseAwaitActionBuilder<any, any>*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    await<T>(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): SseAwaitActionBuilder$On<T>;
    await<T>(arg0: java.time.Duration): SseAwaitActionBuilder$On<T>;
    await<T>(arg0: long): SseAwaitActionBuilder$On<T>;
    await<T>(arg0: string): SseAwaitActionBuilder$On<T>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end SseSetCheckActionBuilder
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class Ws$Prefix /* extends java.lang.Object*/ {
    checkBinaryMessage(arg0: Func<io.gatling.javaapi.core.Session, string>): WsFrameCheck$Binary;
    checkBinaryMessage(arg0: string): WsFrameCheck$Binary;
    checkTextMessage(arg0: Func<io.gatling.javaapi.core.Session, string>): WsFrameCheck$Text;
    checkTextMessage(arg0: string): WsFrameCheck$Text;
    equals(arg0: any /*java.lang.Object*/): boolean;
    processUnmatchedMessages(
      arg0: BiFunction<
        java.util.List<any /*io.gatling.http.action.ws.WsInboundMessage*/>,
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session
      >
    ): io.gatling.javaapi.core.ActionBuilder;
    processUnmatchedMessages(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: BiFunction<
        java.util.List<any /*io.gatling.http.action.ws.WsInboundMessage*/>,
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session
      >
    ): io.gatling.javaapi.core.ActionBuilder;
    processUnmatchedMessages(
      arg0: string,
      arg1: BiFunction<
        java.util.List<any /*io.gatling.http.action.ws.WsInboundMessage*/>,
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session
      >
    ): io.gatling.javaapi.core.ActionBuilder;
    toString(): string;
  } // end Ws$Prefix
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class Ws /* extends java.lang.Object*/ {
    close(): io.gatling.javaapi.core.ActionBuilder;
    close(arg0: int, arg1: string): io.gatling.javaapi.core.ActionBuilder;
    connect(arg0: Func<io.gatling.javaapi.core.Session, string>): WsConnectActionBuilder;
    connect(arg0: string): WsConnectActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    sendBytes(arg0: Func<io.gatling.javaapi.core.Session, bytearray>): WsSendBinaryActionBuilder;
    sendBytes(arg0: bytearray): WsSendBinaryActionBuilder;
    sendBytes(arg0: string): WsSendBinaryActionBuilder;
    sendText(arg0: Func<io.gatling.javaapi.core.Session, string>): WsSendTextActionBuilder;
    sendText(arg0: string): WsSendTextActionBuilder;
    setCheck(): WsSetCheckActionBuilder;
    toString(): string;
    wsName(arg0: Func<io.gatling.javaapi.core.Session, string>): Ws;
    wsName(arg0: string): Ws;
  } // end Ws
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class WsAwaitActionBuilder$On<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    on(...arg0: WsFrameCheck[]): T;
    on(arg0: java.util.List<WsFrameCheck>): T;
    toString(): string;
  } // end WsAwaitActionBuilder$On
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class WsConnectActionBuilder /* extends RequestActionBuilder<any, any> implements WsAwaitActionBuilder<any, any>*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    autoReplyTextFrame(arg0: Func<string, string>): WsConnectActionBuilder;
    await<T>(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): WsAwaitActionBuilder$On<T>;
    await<T>(arg0: java.time.Duration): WsAwaitActionBuilder$On<T>;
    await<T>(arg0: long): WsAwaitActionBuilder$On<T>;
    await<T>(arg0: string): WsAwaitActionBuilder$On<T>;
    basicAuth<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    basicAuth<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    basicAuth<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    basicAuth<T>(arg0: string, arg1: string): T;
    digestAuth<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    digestAuth<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    digestAuth<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    digestAuth<T>(arg0: string, arg1: string): T;
    disableUrlEncoding<T>(): T;
    equals(arg0: any /*java.lang.Object*/): boolean;
    header<T>(arg0: any /*java.lang.CharSequence*/, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    header<T>(arg0: any /*java.lang.CharSequence*/, arg1: string): T;
    headers<T>(arg0: java.util.Map<any /*java.lang.CharSequence*/, string>): T;
    ignoreProtocolAuth<T>(): T;
    ignoreProtocolHeaders<T>(): T;
    ignoreProtocolSignatureCalculators<T>(): T;
    multivaluedQueryParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedQueryParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: java.util.List<any /*java.lang.Object*/>
    ): T;
    multivaluedQueryParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    multivaluedQueryParam<T>(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>
    ): T;
    multivaluedQueryParam<T>(arg0: string, arg1: java.util.List<any /*java.lang.Object*/>): T;
    multivaluedQueryParam<T>(arg0: string, arg1: string): T;
    onConnected(arg0: io.gatling.javaapi.core.ChainBuilder): WsConnectActionBuilder;
    proxy<T>(arg0: Proxy): T;
    queryParam<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): T;
    queryParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: any /*java.lang.Object*/): T;
    queryParam<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    queryParam<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): T;
    queryParam<T>(arg0: string, arg1: any /*java.lang.Object*/): T;
    queryParam<T>(arg0: string, arg1: string): T;
    queryParamMap<T>(arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>): T;
    queryParamMap<T>(arg0: java.util.Map<string, any /*java.lang.Object*/>): T;
    queryParamMap<T>(arg0: string): T;
    queryParamSeq<T>(arg0: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.util.Map$Entry*/>>): T;
    queryParamSeq<T>(arg0: java.util.List<any /*java.util.Map$Entry*/>): T;
    queryParamSeq<T>(arg0: string): T;
    sign<T>(
      arg0: BiFunction<io.gatling.http.client.Request, io.gatling.javaapi.core.Session, io.gatling.http.client.Request>
    ): T;
    sign<T>(arg0: Func<io.gatling.http.client.Request, io.gatling.http.client.Request>): T;
    signWithOAuth1<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: Func<io.gatling.javaapi.core.Session, string>,
      arg3: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    signWithOAuth1<T>(arg0: string, arg1: string, arg2: string, arg3: string): T;
    subprotocol(arg0: Func<io.gatling.javaapi.core.Session, string>): WsConnectActionBuilder;
    subprotocol(arg0: string): WsConnectActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end WsConnectActionBuilder
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class WsFrameCheck$Binary$TypedCondition /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(...arg0: io.gatling.javaapi.core.CheckBuilder[]): WsFrameCheck$Binary;
    then(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): WsFrameCheck$Binary;
    toString(): string;
  } // end WsFrameCheck$Binary$TypedCondition
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class WsFrameCheck$Binary$UntypedCondition /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(...arg0: io.gatling.javaapi.core.CheckBuilder[]): WsFrameCheck$Binary;
    then(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): WsFrameCheck$Binary;
    toString(): string;
  } // end WsFrameCheck$Binary$UntypedCondition
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class WsFrameCheck$Binary /* extends WsFrameCheck*/ {
    asScala(): any; /*io.gatling.http.check.ws.WsFrameCheck*/
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): WsFrameCheck$Binary;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): WsFrameCheck$Binary;
    checkIf(
      arg0: BiFunction<bytearray, io.gatling.javaapi.core.Session, boolean | null>
    ): WsFrameCheck$Binary$TypedCondition;
    checkIf(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>): WsFrameCheck$Binary$UntypedCondition;
    checkIf(arg0: string): WsFrameCheck$Binary$UntypedCondition;
    equals(arg0: any /*java.lang.Object*/): boolean;
    matching(...arg0: io.gatling.javaapi.core.CheckBuilder[]): WsFrameCheck$Binary;
    matching(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): WsFrameCheck$Binary;
    postCheck(arg0: Func<io.gatling.javaapi.core.Session, io.gatling.javaapi.core.Session>): WsFrameCheck$Binary;
    silent(): WsFrameCheck$Binary;
    toString(): string;
  } // end WsFrameCheck$Binary
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class WsFrameCheck$Text$TypedCondition /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(...arg0: io.gatling.javaapi.core.CheckBuilder[]): WsFrameCheck$Text;
    then(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): WsFrameCheck$Text;
    toString(): string;
  } // end WsFrameCheck$Text$TypedCondition
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class WsFrameCheck$Text$UntypedCondition /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(...arg0: io.gatling.javaapi.core.CheckBuilder[]): WsFrameCheck$Text;
    then(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): WsFrameCheck$Text;
    toString(): string;
  } // end WsFrameCheck$Text$UntypedCondition
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class WsFrameCheck$Text /* extends WsFrameCheck*/ {
    asScala(): any; /*io.gatling.http.check.ws.WsFrameCheck*/
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): WsFrameCheck$Text;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): WsFrameCheck$Text;
    checkIf(
      arg0: BiFunction<string, io.gatling.javaapi.core.Session, boolean | null>
    ): WsFrameCheck$Text$TypedCondition;
    checkIf(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>): WsFrameCheck$Text$UntypedCondition;
    checkIf(arg0: string): WsFrameCheck$Text$UntypedCondition;
    equals(arg0: any /*java.lang.Object*/): boolean;
    matching(...arg0: io.gatling.javaapi.core.CheckBuilder[]): WsFrameCheck$Text;
    matching(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): WsFrameCheck$Text;
    postCheck(arg0: Func<io.gatling.javaapi.core.Session, io.gatling.javaapi.core.Session>): WsFrameCheck$Text;
    silent(): WsFrameCheck$Text;
    toString(): string;
  } // end WsFrameCheck$Text
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class WsFrameCheck /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.http.check.ws.WsFrameCheck*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end WsFrameCheck
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class WsSendBinaryActionBuilder /* extends java.lang.Object implements WsAwaitActionBuilder<any, any>*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    await<T>(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): WsAwaitActionBuilder$On<T>;
    await<T>(arg0: java.time.Duration): WsAwaitActionBuilder$On<T>;
    await<T>(arg0: long): WsAwaitActionBuilder$On<T>;
    await<T>(arg0: string): WsAwaitActionBuilder$On<T>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end WsSendBinaryActionBuilder
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class WsSendTextActionBuilder /* extends java.lang.Object implements WsAwaitActionBuilder<any, any>*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    await<T>(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): WsAwaitActionBuilder$On<T>;
    await<T>(arg0: java.time.Duration): WsAwaitActionBuilder$On<T>;
    await<T>(arg0: long): WsAwaitActionBuilder$On<T>;
    await<T>(arg0: string): WsAwaitActionBuilder$On<T>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end WsSendTextActionBuilder
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  class WsSetCheckActionBuilder /* extends java.lang.Object implements WsAwaitActionBuilder<any, any>*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    await<T>(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): WsAwaitActionBuilder$On<T>;
    await<T>(arg0: java.time.Duration): WsAwaitActionBuilder$On<T>;
    await<T>(arg0: long): WsAwaitActionBuilder$On<T>;
    await<T>(arg0: string): WsAwaitActionBuilder$On<T>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end WsSetCheckActionBuilder
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  interface SseAwaitActionBuilder<T, W> /* extends io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any /*io.gatling.core.action.builder.ActionBuilder*/;
    await(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): SseAwaitActionBuilder$On<T>;
    await(arg0: java.time.Duration): SseAwaitActionBuilder$On<T>;
    await(arg0: long): SseAwaitActionBuilder$On<T>;
    await(arg0: string): SseAwaitActionBuilder$On<T>;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
  } // end SseAwaitActionBuilder
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.http {
  interface WsAwaitActionBuilder<T, W> /* extends io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any /*io.gatling.core.action.builder.ActionBuilder*/;
    await(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): WsAwaitActionBuilder$On<T>;
    await(arg0: java.time.Duration): WsAwaitActionBuilder$On<T>;
    await(arg0: long): WsAwaitActionBuilder$On<T>;
    await(arg0: string): WsAwaitActionBuilder$On<T>;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
  } // end WsAwaitActionBuilder
} // end namespace io.gatling.javaapi.http
declare namespace io.gatling.javaapi.jdbc {
  class Jdbc /* extends java.lang.Object*/ {
    begin(): JdbcBeginActionBuilder;
    callableStatement(arg0: Func<io.gatling.javaapi.core.Session, string>): JdbcCallableStatementActionBuilder;
    callableStatement(arg0: string): JdbcCallableStatementActionBuilder;
    commit(): JdbcTransactionActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    preparedStatement(arg0: Func<io.gatling.javaapi.core.Session, string>): JdbcPreparedStatementActionBuilder;
    preparedStatement(arg0: string): JdbcPreparedStatementActionBuilder;
    rollback(): JdbcTransactionActionBuilder;
    statement(arg0: Func<io.gatling.javaapi.core.Session, string>): JdbcStatementActionBuilder;
    statement(arg0: string): JdbcStatementActionBuilder;
    toString(): string;
  } // end Jdbc
} // end namespace io.gatling.javaapi.jdbc
declare namespace io.gatling.javaapi.jdbc {
  class JdbcBeginActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    readOnly(): JdbcBeginActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
    transactionIsolation(arg0: int): JdbcBeginActionBuilder;
  } // end JdbcBeginActionBuilder
} // end namespace io.gatling.javaapi.jdbc
declare namespace io.gatling.javaapi.jdbc {
  class JdbcCallableStatementActionBuilder /* extends JdbcRequestActionBuilder<any, any>*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    check<T>(...arg0: io.gatling.javaapi.core.CheckBuilder[]): T;
    check<T>(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): T;
    checkIf<T>(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
    ): JdbcRequestActionBuilder$UntypedCondition<T>;
    checkIf<T>(arg0: string): JdbcRequestActionBuilder$UntypedCondition<T>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    params(...arg0: any /*java.lang.Object*/[]): JdbcCallableStatementActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end JdbcCallableStatementActionBuilder
} // end namespace io.gatling.javaapi.jdbc
declare namespace io.gatling.javaapi.jdbc {
  class JdbcDsl /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end JdbcDsl
} // end namespace io.gatling.javaapi.jdbc
declare namespace io.gatling.javaapi.jdbc {
  class JdbcParam /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end JdbcParam
} // end namespace io.gatling.javaapi.jdbc
declare namespace io.gatling.javaapi.jdbc {
  class JdbcPreparedStatementActionBuilder /* extends JdbcRequestActionBuilder<any, any>*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    batch(
      arg0: Func<io.gatling.javaapi.core.Session, java.util.List<java.util.List<any /*java.lang.Object*/>>>
    ): JdbcPreparedStatementActionBuilder;
    batch(arg0: string): JdbcPreparedStatementActionBuilder;
    check<T>(...arg0: io.gatling.javaapi.core.CheckBuilder[]): T;
    check<T>(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): T;
    checkIf<T>(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
    ): JdbcRequestActionBuilder$UntypedCondition<T>;
    checkIf<T>(arg0: string): JdbcRequestActionBuilder$UntypedCondition<T>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    params(...arg0: any /*java.lang.Object*/[]): JdbcPreparedStatementActionBuilder;
    returnGeneratedKeys(): JdbcPreparedStatementActionBuilder;
    returnGeneratedKeys(arg0: string, ...arg1: string[]): JdbcPreparedStatementActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end JdbcPreparedStatementActionBuilder
} // end namespace io.gatling.javaapi.jdbc
declare namespace io.gatling.javaapi.jdbc {
  class JdbcProtocolBuilder$Base /* extends java.lang.Object*/ {
    dataSource(arg0: any /*javax.sql.DataSource*/): JdbcProtocolBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
    url(arg0: string): JdbcProtocolBuilder;
  } // end JdbcProtocolBuilder$Base
} // end namespace io.gatling.javaapi.jdbc
declare namespace io.gatling.javaapi.jdbc {
  class JdbcProtocolBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ProtocolBuilder*/ {
    credentials(arg0: string, arg1: string): JdbcProtocolBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    fetchSize(arg0: int): JdbcProtocolBuilder;
    loginTimeout(arg0: java.time.Duration): JdbcProtocolBuilder;
    loginTimeout(arg0: long): JdbcProtocolBuilder;
    maxConnections(arg0: int): JdbcProtocolBuilder;
    property(arg0: string, arg1: string): JdbcProtocolBuilder;
    protocol(): any; /*io.gatling.core.protocol.Protocol*/
    queryTimeout(arg0: java.time.Duration): JdbcProtocolBuilder;
    queryTimeout(arg0: long): JdbcProtocolBuilder;
    toString(): string;
  } // end JdbcProtocolBuilder
} // end namespace io.gatling.javaapi.jdbc
declare namespace io.gatling.javaapi.jdbc {
  class JdbcRequestActionBuilder$UntypedCondition<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(...arg0: io.gatling.javaapi.core.CheckBuilder[]): T;
    then(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): T;
    toString(): string;
  } // end JdbcRequestActionBuilder$UntypedCondition
} // end namespace io.gatling.javaapi.jdbc
declare namespace io.gatling.javaapi.jdbc {
  class JdbcRequestActionBuilder<T, W> /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): T;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): T;
    checkIf(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>): JdbcRequestActionBuilder$UntypedCondition<T>;
    checkIf(arg0: string): JdbcRequestActionBuilder$UntypedCondition<T>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end JdbcRequestActionBuilder
} // end namespace io.gatling.javaapi.jdbc
declare namespace io.gatling.javaapi.jdbc {
  class JdbcStatementActionBuilder /* extends JdbcRequestActionBuilder<any, any>*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    check<T>(...arg0: io.gatling.javaapi.core.CheckBuilder[]): T;
    check<T>(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): T;
    checkIf<T>(
      arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
    ): JdbcRequestActionBuilder$UntypedCondition<T>;
    checkIf<T>(arg0: string): JdbcRequestActionBuilder$UntypedCondition<T>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    returnGeneratedKeys(): JdbcStatementActionBuilder;
    returnGeneratedKeys(arg0: string, ...arg1: string[]): JdbcStatementActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end JdbcStatementActionBuilder
} // end namespace io.gatling.javaapi.jdbc
declare namespace io.gatling.javaapi.jdbc {
  class JdbcTransactionActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end JdbcTransactionActionBuilder
} // end namespace io.gatling.javaapi.jdbc
declare namespace io.gatling.javaapi.jms {
  class Jms /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    requestReply(): JmsRequestReplyActionBuilder$Queue;
    send(): JmsSendActionBuilder$Queue;
    toString(): string;
  } // end Jms
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsCheckBuilder$JmsProperty /* extends JmsCheckBuilder$JmsPropertyOfTypeFind$Default<any>*/ {
    asScala(): any; /*io.gatling.core.check.CheckBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    exists(): io.gatling.javaapi.core.CheckBuilder$Final;
    find<JavaX>(): io.gatling.javaapi.core.CheckBuilder$Validate<JavaX>;
    gt<JavaX>(arg0: Func<io.gatling.javaapi.core.Session, JavaX>): io.gatling.javaapi.core.CheckBuilder$Final;
    gt<JavaX>(arg0: JavaX): io.gatling.javaapi.core.CheckBuilder$Final;
    gtEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    gte<JavaX>(arg0: Func<io.gatling.javaapi.core.Session, JavaX>): io.gatling.javaapi.core.CheckBuilder$Final;
    gte<JavaX>(arg0: JavaX): io.gatling.javaapi.core.CheckBuilder$Final;
    gteEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    in<JavaX>(...arg0: JavaX[]): io.gatling.javaapi.core.CheckBuilder$Final;
    in<JavaX>(
      arg0: Func<io.gatling.javaapi.core.Session, java.util.List<JavaX>>
    ): io.gatling.javaapi.core.CheckBuilder$Final;
    in<JavaX>(arg0: java.util.List<JavaX>): io.gatling.javaapi.core.CheckBuilder$Final;
    inEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    is<JavaX>(arg0: Func<io.gatling.javaapi.core.Session, JavaX>): io.gatling.javaapi.core.CheckBuilder$Final;
    is<JavaX>(arg0: JavaX): io.gatling.javaapi.core.CheckBuilder$Final;
    isEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    isNull(): io.gatling.javaapi.core.CheckBuilder$Final;
    logActualValueInError(arg0: boolean): io.gatling.javaapi.core.CheckBuilder$Final;
    lt<JavaX>(arg0: Func<io.gatling.javaapi.core.Session, JavaX>): io.gatling.javaapi.core.CheckBuilder$Final;
    lt<JavaX>(arg0: JavaX): io.gatling.javaapi.core.CheckBuilder$Final;
    ltEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    lte<JavaX>(arg0: Func<io.gatling.javaapi.core.Session, JavaX>): io.gatling.javaapi.core.CheckBuilder$Final;
    lte<JavaX>(arg0: JavaX): io.gatling.javaapi.core.CheckBuilder$Final;
    lteEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    name(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    not<JavaX>(arg0: Func<io.gatling.javaapi.core.Session, JavaX>): io.gatling.javaapi.core.CheckBuilder$Final;
    not<JavaX>(arg0: JavaX): io.gatling.javaapi.core.CheckBuilder$Final;
    notEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    notExists(): io.gatling.javaapi.core.CheckBuilder$Final;
    notNull(): io.gatling.javaapi.core.CheckBuilder$Final;
    ofBoolean(): io.gatling.javaapi.core.CheckBuilder$Find<boolean | null>;
    ofByte(): io.gatling.javaapi.core.CheckBuilder$Find<byte | null>;
    ofDouble(): io.gatling.javaapi.core.CheckBuilder$Find<double | null>;
    ofInt(): io.gatling.javaapi.core.CheckBuilder$Find<int | null>;
    ofLong(): io.gatling.javaapi.core.CheckBuilder$Find<long | null>;
    ofObject(): io.gatling.javaapi.core.CheckBuilder$Find<any /*java.lang.Object*/>;
    ofShort(): io.gatling.javaapi.core.CheckBuilder$Find<short | null>;
    ofString(): io.gatling.javaapi.core.CheckBuilder$Find<string>;
    optional(): io.gatling.javaapi.core.CheckBuilder$Final;
    saveAs(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    shouldBe<X>(arg0: Func<io.gatling.javaapi.core.Session, X>): io.gatling.javaapi.core.CheckBuilder$Final;
    shouldBe<X>(arg0: X): io.gatling.javaapi.core.CheckBuilder$Final;
    toString(): string;
    transform<X2, JavaX>(arg0: Func<JavaX, X2>): io.gatling.javaapi.core.CheckBuilder$Validate<X2>;
    transformWithSession<X2, JavaX>(
      arg0: BiFunction<JavaX, io.gatling.javaapi.core.Session, X2>
    ): io.gatling.javaapi.core.CheckBuilder$Validate<X2>;
    type(): any; /*io.gatling.javaapi.core.CheckBuilder$CheckType*/
    validate<JavaX>(
      arg0: string,
      arg1: BiFunction<JavaX, io.gatling.javaapi.core.Session, JavaX>
    ): io.gatling.javaapi.core.CheckBuilder$Final;
    verify<JavaX>(
      arg0: string,
      arg1: BiFunction<JavaX, io.gatling.javaapi.core.Session, string>
    ): io.gatling.javaapi.core.CheckBuilder$Final;
    withDefault<JavaX>(
      arg0: Func<io.gatling.javaapi.core.Session, JavaX>
    ): io.gatling.javaapi.core.CheckBuilder$Validate<JavaX>;
    withDefault<JavaX>(arg0: JavaX): io.gatling.javaapi.core.CheckBuilder$Validate<JavaX>;
    withDefaultEl<JavaX>(arg0: string): io.gatling.javaapi.core.CheckBuilder$Validate<JavaX>;
    within<X>(...arg0: X[]): io.gatling.javaapi.core.CheckBuilder$Final;
    within<X>(
      arg0: Func<io.gatling.javaapi.core.Session, java.util.List<X>>
    ): io.gatling.javaapi.core.CheckBuilder$Final;
    within<X>(arg0: java.util.List<X>): io.gatling.javaapi.core.CheckBuilder$Final;
    withinEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
  } // end JmsCheckBuilder$JmsProperty
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsCheckBuilder$JmsPropertyOfTypeFind$Default<
    T
  > /* extends io.gatling.javaapi.core.CheckBuilder$Find$Default<T, any, any, any> implements JmsCheckBuilder$JmsPropertyOfTypeFind*/ {
    asScala(): any; /*io.gatling.core.check.CheckBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    exists(): io.gatling.javaapi.core.CheckBuilder$Final;
    find<JavaX>(): io.gatling.javaapi.core.CheckBuilder$Validate<JavaX>;
    gt<JavaX>(arg0: Func<io.gatling.javaapi.core.Session, JavaX>): io.gatling.javaapi.core.CheckBuilder$Final;
    gt<JavaX>(arg0: JavaX): io.gatling.javaapi.core.CheckBuilder$Final;
    gtEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    gte<JavaX>(arg0: Func<io.gatling.javaapi.core.Session, JavaX>): io.gatling.javaapi.core.CheckBuilder$Final;
    gte<JavaX>(arg0: JavaX): io.gatling.javaapi.core.CheckBuilder$Final;
    gteEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    in<JavaX>(...arg0: JavaX[]): io.gatling.javaapi.core.CheckBuilder$Final;
    in<JavaX>(
      arg0: Func<io.gatling.javaapi.core.Session, java.util.List<JavaX>>
    ): io.gatling.javaapi.core.CheckBuilder$Final;
    in<JavaX>(arg0: java.util.List<JavaX>): io.gatling.javaapi.core.CheckBuilder$Final;
    inEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    is<JavaX>(arg0: Func<io.gatling.javaapi.core.Session, JavaX>): io.gatling.javaapi.core.CheckBuilder$Final;
    is<JavaX>(arg0: JavaX): io.gatling.javaapi.core.CheckBuilder$Final;
    isEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    isNull(): io.gatling.javaapi.core.CheckBuilder$Final;
    logActualValueInError(arg0: boolean): io.gatling.javaapi.core.CheckBuilder$Final;
    lt<JavaX>(arg0: Func<io.gatling.javaapi.core.Session, JavaX>): io.gatling.javaapi.core.CheckBuilder$Final;
    lt<JavaX>(arg0: JavaX): io.gatling.javaapi.core.CheckBuilder$Final;
    ltEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    lte<JavaX>(arg0: Func<io.gatling.javaapi.core.Session, JavaX>): io.gatling.javaapi.core.CheckBuilder$Final;
    lte<JavaX>(arg0: JavaX): io.gatling.javaapi.core.CheckBuilder$Final;
    lteEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    name(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    not<JavaX>(arg0: Func<io.gatling.javaapi.core.Session, JavaX>): io.gatling.javaapi.core.CheckBuilder$Final;
    not<JavaX>(arg0: JavaX): io.gatling.javaapi.core.CheckBuilder$Final;
    notEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    notExists(): io.gatling.javaapi.core.CheckBuilder$Final;
    notNull(): io.gatling.javaapi.core.CheckBuilder$Final;
    ofBoolean(): io.gatling.javaapi.core.CheckBuilder$Find<boolean | null>;
    ofByte(): io.gatling.javaapi.core.CheckBuilder$Find<byte | null>;
    ofDouble(): io.gatling.javaapi.core.CheckBuilder$Find<double | null>;
    ofInt(): io.gatling.javaapi.core.CheckBuilder$Find<int | null>;
    ofLong(): io.gatling.javaapi.core.CheckBuilder$Find<long | null>;
    ofObject(): io.gatling.javaapi.core.CheckBuilder$Find<any /*java.lang.Object*/>;
    ofShort(): io.gatling.javaapi.core.CheckBuilder$Find<short | null>;
    ofString(): io.gatling.javaapi.core.CheckBuilder$Find<string>;
    optional(): io.gatling.javaapi.core.CheckBuilder$Final;
    saveAs(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    shouldBe<X>(arg0: Func<io.gatling.javaapi.core.Session, X>): io.gatling.javaapi.core.CheckBuilder$Final;
    shouldBe<X>(arg0: X): io.gatling.javaapi.core.CheckBuilder$Final;
    toString(): string;
    transform<X2, JavaX>(arg0: Func<JavaX, X2>): io.gatling.javaapi.core.CheckBuilder$Validate<X2>;
    transformWithSession<X2, JavaX>(
      arg0: BiFunction<JavaX, io.gatling.javaapi.core.Session, X2>
    ): io.gatling.javaapi.core.CheckBuilder$Validate<X2>;
    type(): any; /*io.gatling.javaapi.core.CheckBuilder$CheckType*/
    validate<JavaX>(
      arg0: string,
      arg1: BiFunction<JavaX, io.gatling.javaapi.core.Session, JavaX>
    ): io.gatling.javaapi.core.CheckBuilder$Final;
    verify<JavaX>(
      arg0: string,
      arg1: BiFunction<JavaX, io.gatling.javaapi.core.Session, string>
    ): io.gatling.javaapi.core.CheckBuilder$Final;
    withDefault<JavaX>(
      arg0: Func<io.gatling.javaapi.core.Session, JavaX>
    ): io.gatling.javaapi.core.CheckBuilder$Validate<JavaX>;
    withDefault<JavaX>(arg0: JavaX): io.gatling.javaapi.core.CheckBuilder$Validate<JavaX>;
    withDefaultEl<JavaX>(arg0: string): io.gatling.javaapi.core.CheckBuilder$Validate<JavaX>;
    within<X>(...arg0: X[]): io.gatling.javaapi.core.CheckBuilder$Final;
    within<X>(
      arg0: Func<io.gatling.javaapi.core.Session, java.util.List<X>>
    ): io.gatling.javaapi.core.CheckBuilder$Final;
    within<X>(arg0: java.util.List<X>): io.gatling.javaapi.core.CheckBuilder$Final;
    withinEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
  } // end JmsCheckBuilder$JmsPropertyOfTypeFind$Default
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsDestination /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.jms.request.JmsDestination*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end JmsDestination
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsDsl /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end JmsDsl
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsJndiConnectionFactoryBuilder$Base /* extends java.lang.Object*/ {
    connectionFactoryName(arg0: string): JmsJndiConnectionFactoryBuilder$Url;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end JmsJndiConnectionFactoryBuilder$Base
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsJndiConnectionFactoryBuilder$ContextFactory /* extends java.lang.Object*/ {
    contextFactory(arg0: string): JmsJndiConnectionFactoryBuilder;
    credentials(arg0: string, arg1: string): JmsJndiConnectionFactoryBuilder$ContextFactory;
    equals(arg0: any /*java.lang.Object*/): boolean;
    property(arg0: string, arg1: string): JmsJndiConnectionFactoryBuilder$ContextFactory;
    toString(): string;
  } // end JmsJndiConnectionFactoryBuilder$ContextFactory
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsJndiConnectionFactoryBuilder$Url /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
    url(arg0: string): JmsJndiConnectionFactoryBuilder$ContextFactory;
  } // end JmsJndiConnectionFactoryBuilder$Url
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsJndiConnectionFactoryBuilder /* extends java.lang.Object*/ {
    build(): any; /*jakarta.jms.ConnectionFactory*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end JmsJndiConnectionFactoryBuilder
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsProtocolBuilder$Base /* extends java.lang.Object*/ {
    connectionFactory(arg0: JmsJndiConnectionFactoryBuilder): JmsProtocolBuilder;
    connectionFactory(arg0: any /*jakarta.jms.ConnectionFactory*/): JmsProtocolBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end JmsProtocolBuilder$Base
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsProtocolBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ProtocolBuilder*/ {
    credentials(arg0: string, arg1: string): JmsProtocolBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    listenerThreadCount(arg0: int): JmsProtocolBuilder;
    matchByCorrelationId(): JmsProtocolBuilder;
    matchByMessageId(): JmsProtocolBuilder;
    messageMatcher(arg0: JmsMessageMatcher): JmsProtocolBuilder;
    protocol(): any; /*io.gatling.core.protocol.Protocol*/
    replyTimeout(arg0: java.time.Duration): JmsProtocolBuilder;
    replyTimeout(arg0: long): JmsProtocolBuilder;
    toString(): string;
    useNonPersistentDeliveryMode(): JmsProtocolBuilder;
    usePersistentDeliveryMode(): JmsProtocolBuilder;
  } // end JmsProtocolBuilder
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsRequestReplyActionBuilder$Message /* extends java.lang.Object*/ {
    bytesMessage(arg0: Func<io.gatling.javaapi.core.Session, bytearray>): JmsRequestReplyActionBuilder;
    bytesMessage(arg0: bytearray): JmsRequestReplyActionBuilder;
    bytesMessage(arg0: string): JmsRequestReplyActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    mapMessage(
      arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>
    ): JmsRequestReplyActionBuilder;
    mapMessage(arg0: java.util.Map<string, any /*java.lang.Object*/>): JmsRequestReplyActionBuilder;
    mapMessage(arg0: string): JmsRequestReplyActionBuilder;
    noJmsReplyTo(): JmsRequestReplyActionBuilder$Message;
    objectMessage(arg0: Func<io.gatling.javaapi.core.Session, java.io.Serializable>): JmsRequestReplyActionBuilder;
    objectMessage(arg0: java.io.Serializable): JmsRequestReplyActionBuilder;
    objectMessage(arg0: string): JmsRequestReplyActionBuilder;
    replyDestination(arg0: JmsDestination): JmsRequestReplyActionBuilder$Message;
    replyQueue(arg0: Func<io.gatling.javaapi.core.Session, string>): JmsRequestReplyActionBuilder$Message;
    replyQueue(arg0: string): JmsRequestReplyActionBuilder$Message;
    selector(arg0: Func<io.gatling.javaapi.core.Session, string>): JmsRequestReplyActionBuilder$Message;
    selector(arg0: string): JmsRequestReplyActionBuilder$Message;
    textMessage(arg0: Func<io.gatling.javaapi.core.Session, string>): JmsRequestReplyActionBuilder;
    textMessage(arg0: string): JmsRequestReplyActionBuilder;
    toString(): string;
    trackerDestination(arg0: JmsDestination): JmsRequestReplyActionBuilder$Message;
    trackerQueue(arg0: Func<io.gatling.javaapi.core.Session, string>): JmsRequestReplyActionBuilder$Message;
    trackerQueue(arg0: string): JmsRequestReplyActionBuilder$Message;
  } // end JmsRequestReplyActionBuilder$Message
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsRequestReplyActionBuilder$Queue /* extends java.lang.Object*/ {
    destination(arg0: JmsDestination): JmsRequestReplyActionBuilder$Message;
    equals(arg0: any /*java.lang.Object*/): boolean;
    queue(arg0: Func<io.gatling.javaapi.core.Session, string>): JmsRequestReplyActionBuilder$Message;
    queue(arg0: string): JmsRequestReplyActionBuilder$Message;
    toString(): string;
  } // end JmsRequestReplyActionBuilder$Queue
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsRequestReplyActionBuilder$TypedCondition /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(...arg0: io.gatling.javaapi.core.CheckBuilder[]): JmsRequestReplyActionBuilder;
    then(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): JmsRequestReplyActionBuilder;
    toString(): string;
  } // end JmsRequestReplyActionBuilder$TypedCondition
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsRequestReplyActionBuilder$UntypedCondition /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    then(...arg0: io.gatling.javaapi.core.CheckBuilder[]): JmsRequestReplyActionBuilder;
    then(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): JmsRequestReplyActionBuilder;
    toString(): string;
  } // end JmsRequestReplyActionBuilder$UntypedCondition
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsRequestReplyActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): JmsRequestReplyActionBuilder;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): JmsRequestReplyActionBuilder;
    checkIf(
      arg0: BiFunction<any /*jakarta.jms.Message*/, io.gatling.javaapi.core.Session, boolean | null>
    ): JmsRequestReplyActionBuilder$TypedCondition;
    checkIf(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>): JmsRequestReplyActionBuilder$UntypedCondition;
    checkIf(arg0: string): JmsRequestReplyActionBuilder$UntypedCondition;
    correlationId(arg0: Func<io.gatling.javaapi.core.Session, string>): JmsRequestReplyActionBuilder;
    correlationId(arg0: string): JmsRequestReplyActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    jmsType(arg0: Func<io.gatling.javaapi.core.Session, string>): JmsRequestReplyActionBuilder;
    jmsType(arg0: string): JmsRequestReplyActionBuilder;
    postCheck(
      arg0: Func<io.gatling.javaapi.core.Session, io.gatling.javaapi.core.Session>
    ): JmsRequestReplyActionBuilder;
    priority(arg0: Func<io.gatling.javaapi.core.Session, int | null>): JmsRequestReplyActionBuilder;
    priority(arg0: int): JmsRequestReplyActionBuilder;
    priority(arg0: string): JmsRequestReplyActionBuilder;
    property(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): JmsRequestReplyActionBuilder;
    property(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): JmsRequestReplyActionBuilder;
    property(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): JmsRequestReplyActionBuilder;
    property(arg0: string, arg1: string): JmsRequestReplyActionBuilder;
    timeToLive(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): JmsRequestReplyActionBuilder;
    timeToLive(arg0: java.time.Duration): JmsRequestReplyActionBuilder;
    timeToLive(arg0: long): JmsRequestReplyActionBuilder;
    timeToLive(arg0: string): JmsRequestReplyActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end JmsRequestReplyActionBuilder
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsSendActionBuilder$Message /* extends java.lang.Object*/ {
    bytesMessage(arg0: Func<io.gatling.javaapi.core.Session, bytearray>): JmsSendActionBuilder;
    bytesMessage(arg0: bytearray): JmsSendActionBuilder;
    bytesMessage(arg0: string): JmsSendActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    mapMessage(
      arg0: Func<io.gatling.javaapi.core.Session, java.util.Map<string, any /*java.lang.Object*/>>
    ): JmsSendActionBuilder;
    mapMessage(arg0: java.util.Map<string, any /*java.lang.Object*/>): JmsSendActionBuilder;
    mapMessage(arg0: string): JmsSendActionBuilder;
    objectMessage(arg0: Func<io.gatling.javaapi.core.Session, java.io.Serializable>): JmsSendActionBuilder;
    objectMessage(arg0: java.io.Serializable): JmsSendActionBuilder;
    objectMessage(arg0: string): JmsSendActionBuilder;
    textMessage(arg0: Func<io.gatling.javaapi.core.Session, string>): JmsSendActionBuilder;
    textMessage(arg0: string): JmsSendActionBuilder;
    toString(): string;
  } // end JmsSendActionBuilder$Message
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsSendActionBuilder$Queue /* extends java.lang.Object*/ {
    destination(arg0: JmsDestination): JmsSendActionBuilder$Message;
    equals(arg0: any /*java.lang.Object*/): boolean;
    queue(arg0: Func<io.gatling.javaapi.core.Session, string>): JmsSendActionBuilder$Message;
    queue(arg0: string): JmsSendActionBuilder$Message;
    toString(): string;
  } // end JmsSendActionBuilder$Queue
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  class JmsSendActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    correlationId(arg0: Func<io.gatling.javaapi.core.Session, string>): JmsSendActionBuilder;
    correlationId(arg0: string): JmsSendActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    jmsType(arg0: Func<io.gatling.javaapi.core.Session, string>): JmsSendActionBuilder;
    jmsType(arg0: string): JmsSendActionBuilder;
    priority(arg0: Func<io.gatling.javaapi.core.Session, int | null>): JmsSendActionBuilder;
    priority(arg0: int): JmsSendActionBuilder;
    priority(arg0: string): JmsSendActionBuilder;
    property(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
    ): JmsSendActionBuilder;
    property(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): JmsSendActionBuilder;
    property(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): JmsSendActionBuilder;
    property(arg0: string, arg1: string): JmsSendActionBuilder;
    timeToLive(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): JmsSendActionBuilder;
    timeToLive(arg0: java.time.Duration): JmsSendActionBuilder;
    timeToLive(arg0: long): JmsSendActionBuilder;
    timeToLive(arg0: string): JmsSendActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end JmsSendActionBuilder
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  interface JmsCheckBuilder {} // end JmsCheckBuilder
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  interface JmsCheckBuilder$JmsPropertyOfTypeFind /* extends io.gatling.javaapi.core.CheckBuilder$Find<any>*/ {
    asScala(): any /*io.gatling.core.check.CheckBuilder*/;
    exists(): io.gatling.javaapi.core.CheckBuilder$Final;
    find<JavaX>(): io.gatling.javaapi.core.CheckBuilder$Validate<JavaX>;
    gt<X>(arg0: Func<io.gatling.javaapi.core.Session, X>): io.gatling.javaapi.core.CheckBuilder$Final;
    gt<X>(arg0: X): io.gatling.javaapi.core.CheckBuilder$Final;
    gtEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    gte<X>(arg0: Func<io.gatling.javaapi.core.Session, X>): io.gatling.javaapi.core.CheckBuilder$Final;
    gte<X>(arg0: X): io.gatling.javaapi.core.CheckBuilder$Final;
    gteEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    in<X>(...arg0: X[]): io.gatling.javaapi.core.CheckBuilder$Final;
    in<X>(arg0: Func<io.gatling.javaapi.core.Session, java.util.List<X>>): io.gatling.javaapi.core.CheckBuilder$Final;
    in<X>(arg0: java.util.List<X>): io.gatling.javaapi.core.CheckBuilder$Final;
    inEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    is<X>(arg0: Func<io.gatling.javaapi.core.Session, X>): io.gatling.javaapi.core.CheckBuilder$Final;
    is<X>(arg0: X): io.gatling.javaapi.core.CheckBuilder$Final;
    isEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    isNull(): io.gatling.javaapi.core.CheckBuilder$Final;
    logActualValueInError(arg0: boolean): io.gatling.javaapi.core.CheckBuilder$Final;
    lt<X>(arg0: Func<io.gatling.javaapi.core.Session, X>): io.gatling.javaapi.core.CheckBuilder$Final;
    lt<X>(arg0: X): io.gatling.javaapi.core.CheckBuilder$Final;
    ltEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    lte<X>(arg0: Func<io.gatling.javaapi.core.Session, X>): io.gatling.javaapi.core.CheckBuilder$Final;
    lte<X>(arg0: X): io.gatling.javaapi.core.CheckBuilder$Final;
    lteEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    name(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    not<X>(arg0: Func<io.gatling.javaapi.core.Session, X>): io.gatling.javaapi.core.CheckBuilder$Final;
    not<X>(arg0: X): io.gatling.javaapi.core.CheckBuilder$Final;
    notEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    notExists(): io.gatling.javaapi.core.CheckBuilder$Final;
    notNull(): io.gatling.javaapi.core.CheckBuilder$Final;
    ofBoolean(): io.gatling.javaapi.core.CheckBuilder$Find<boolean | null>;
    ofDouble(): io.gatling.javaapi.core.CheckBuilder$Find<double | null>;
    ofInt(): io.gatling.javaapi.core.CheckBuilder$Find<int | null>;
    ofLong(): io.gatling.javaapi.core.CheckBuilder$Find<long | null>;
    ofObject(): io.gatling.javaapi.core.CheckBuilder$Find<any /*java.lang.Object*/>;
    ofString(): io.gatling.javaapi.core.CheckBuilder$Find<string>;
    optional(): io.gatling.javaapi.core.CheckBuilder$Final;
    saveAs(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
    shouldBe<X>(arg0: Func<io.gatling.javaapi.core.Session, X>): io.gatling.javaapi.core.CheckBuilder$Final;
    shouldBe<X>(arg0: X): io.gatling.javaapi.core.CheckBuilder$Final;
    transform<X, X2>(arg0: Func<X, X2>): io.gatling.javaapi.core.CheckBuilder$Validate<X2>;
    transformWithSession<X, X2>(
      arg0: BiFunction<X, io.gatling.javaapi.core.Session, X2>
    ): io.gatling.javaapi.core.CheckBuilder$Validate<X2>;
    type(): any /*io.gatling.javaapi.core.CheckBuilder$CheckType*/;
    validate<X>(
      arg0: string,
      arg1: BiFunction<X, io.gatling.javaapi.core.Session, X>
    ): io.gatling.javaapi.core.CheckBuilder$Final;
    verify<X>(
      arg0: string,
      arg1: BiFunction<X, io.gatling.javaapi.core.Session, string>
    ): io.gatling.javaapi.core.CheckBuilder$Final;
    withDefault<X>(arg0: Func<io.gatling.javaapi.core.Session, X>): io.gatling.javaapi.core.CheckBuilder$Validate<X>;
    withDefault<X>(arg0: X): io.gatling.javaapi.core.CheckBuilder$Validate<X>;
    withDefaultEl<X>(arg0: string): io.gatling.javaapi.core.CheckBuilder$Validate<X>;
    within<X>(...arg0: X[]): io.gatling.javaapi.core.CheckBuilder$Final;
    within<X>(
      arg0: Func<io.gatling.javaapi.core.Session, java.util.List<X>>
    ): io.gatling.javaapi.core.CheckBuilder$Final;
    within<X>(arg0: java.util.List<X>): io.gatling.javaapi.core.CheckBuilder$Final;
    withinEL(arg0: string): io.gatling.javaapi.core.CheckBuilder$Final;
  } // end JmsCheckBuilder$JmsPropertyOfTypeFind
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.jms {
  interface JmsMessageMatcher {
    prepareRequest(arg0: any /*jakarta.jms.Message*/): void;
    requestMatchId(arg0: any /*jakarta.jms.Message*/): string;
    responseMatchId(arg0: any /*jakarta.jms.Message*/): string;
  } // end JmsMessageMatcher
} // end namespace io.gatling.javaapi.jms
declare namespace io.gatling.javaapi.kafka {
  class ConsumeActionBuilder$Base /* extends java.lang.Object*/ {
    correlationId(arg0: Func<io.gatling.javaapi.core.Session, string>): ConsumeActionBuilder;
    correlationId(arg0: string): ConsumeActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end ConsumeActionBuilder$Base
} // end namespace io.gatling.javaapi.kafka
declare namespace io.gatling.javaapi.kafka {
  class ConsumeActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): ConsumeActionBuilder;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): ConsumeActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    startTimestampFrom(arg0: string): ConsumeActionBuilder;
    timeout(arg0: java.time.Duration): ConsumeActionBuilder;
    timeout(arg0: long): ConsumeActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end ConsumeActionBuilder
} // end namespace io.gatling.javaapi.kafka
declare namespace io.gatling.javaapi.kafka {
  class Kafka /* extends KafkaProtocolBuilder*/ {
    bootstrapServers(...arg0: string[]): KafkaProtocolBuilder;
    consumeBuffer(arg0: int, arg1: java.time.Duration): KafkaProtocolBuilder;
    consumerProperties(arg0: java.util.Map<string, string>): KafkaProtocolBuilder;
    consumerProperty(arg0: string, arg1: string): KafkaProtocolBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    keyStore(arg0: string, arg1: string): KafkaProtocolBuilder;
    keyStore(arg0: string, arg1: string, arg2: string): KafkaProtocolBuilder;
    matchByHeader(arg0: string): KafkaProtocolBuilder;
    matchByKey(): KafkaProtocolBuilder;
    matchByValue(arg0: io.gatling.javaapi.core.CheckBuilder): KafkaProtocolBuilder;
    poll(): io.gatling.javaapi.core.ActionBuilder;
    producerProperties(arg0: java.util.Map<string, string>): KafkaProtocolBuilder;
    producerProperty(arg0: string, arg1: string): KafkaProtocolBuilder;
    properties(arg0: java.util.Map<string, string>): KafkaProtocolBuilder;
    property(arg0: string, arg1: string): KafkaProtocolBuilder;
    protocol(): any; /*io.gatling.core.protocol.Protocol*/
    replyTimeout(arg0: java.time.Duration): KafkaProtocolBuilder;
    replyTimeout(arg0: long): KafkaProtocolBuilder;
    saslAwsMskIam(): KafkaProtocolBuilder;
    saslAwsMskIamProfile(arg0: string): KafkaProtocolBuilder;
    saslAwsMskIamRole(arg0: string): KafkaProtocolBuilder;
    saslAwsMskIamRole(arg0: string, arg1: string): KafkaProtocolBuilder;
    saslAwsMskIamRole(arg0: string, arg1: string, arg2: string): KafkaProtocolBuilder;
    saslAwsMskIamRole(arg0: string, arg1: string, arg2: string, arg3: string): KafkaProtocolBuilder;
    saslGssapi(arg0: string, arg1: string, arg2: string): KafkaProtocolBuilder;
    saslOauthBearer(arg0: string, arg1: string, arg2: string): KafkaProtocolBuilder;
    saslOauthBearer(arg0: string, arg1: string, arg2: string, arg3: string): KafkaProtocolBuilder;
    saslPlain(arg0: string, arg1: string): KafkaProtocolBuilder;
    saslScramSha256(arg0: string, arg1: string): KafkaProtocolBuilder;
    saslScramSha512(arg0: string, arg1: string): KafkaProtocolBuilder;
    schemaRegistry(arg0: string): KafkaProtocolBuilder;
    schemaRegistryBasicAuth(arg0: string, arg1: string): KafkaProtocolBuilder;
    schemaRegistryProperties(arg0: java.util.Map<string, string>): KafkaProtocolBuilder;
    schemaRegistryProperty(arg0: string, arg1: string): KafkaProtocolBuilder;
    toString(): string;
    trustStore(arg0: string, arg1: string): KafkaProtocolBuilder;
    trustStore(arg0: string, arg1: string, arg2: string): KafkaProtocolBuilder;
    useTls(): KafkaProtocolBuilder;
  } // end Kafka
} // end namespace io.gatling.javaapi.kafka
declare namespace io.gatling.javaapi.kafka {
  class KafkaBuilder /* extends java.lang.Object*/ {
    consume(arg0: Func<io.gatling.javaapi.core.Session, string>): ConsumeActionBuilder$Base;
    consume(arg0: string): ConsumeActionBuilder$Base;
    equals(arg0: any /*java.lang.Object*/): boolean;
    requestReply(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): RequestReplyActionBuilder$Base;
    requestReply(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): RequestReplyActionBuilder$Base;
    requestReply(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): RequestReplyActionBuilder$Base;
    requestReply(arg0: string, arg1: string): RequestReplyActionBuilder$Base;
    send(arg0: Func<io.gatling.javaapi.core.Session, string>): SendActionBuilder$Base;
    send(arg0: string): SendActionBuilder$Base;
    subscribe(arg0: Func<io.gatling.javaapi.core.Session, string>): SubscribeActionBuilder$Base;
    subscribe(arg0: string): SubscribeActionBuilder$Base;
    toString(): string;
  } // end KafkaBuilder
} // end namespace io.gatling.javaapi.kafka
declare namespace io.gatling.javaapi.kafka {
  class KafkaDsl /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end KafkaDsl
} // end namespace io.gatling.javaapi.kafka
declare namespace io.gatling.javaapi.kafka {
  class KafkaProtocolBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ProtocolBuilder*/ {
    bootstrapServers(...arg0: string[]): KafkaProtocolBuilder;
    consumeBuffer(arg0: int, arg1: java.time.Duration): KafkaProtocolBuilder;
    consumerProperties(arg0: java.util.Map<string, string>): KafkaProtocolBuilder;
    consumerProperty(arg0: string, arg1: string): KafkaProtocolBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    keyStore(arg0: string, arg1: string): KafkaProtocolBuilder;
    keyStore(arg0: string, arg1: string, arg2: string): KafkaProtocolBuilder;
    matchByHeader(arg0: string): KafkaProtocolBuilder;
    matchByKey(): KafkaProtocolBuilder;
    matchByValue(arg0: io.gatling.javaapi.core.CheckBuilder): KafkaProtocolBuilder;
    producerProperties(arg0: java.util.Map<string, string>): KafkaProtocolBuilder;
    producerProperty(arg0: string, arg1: string): KafkaProtocolBuilder;
    properties(arg0: java.util.Map<string, string>): KafkaProtocolBuilder;
    property(arg0: string, arg1: string): KafkaProtocolBuilder;
    protocol(): any; /*io.gatling.core.protocol.Protocol*/
    replyTimeout(arg0: java.time.Duration): KafkaProtocolBuilder;
    replyTimeout(arg0: long): KafkaProtocolBuilder;
    saslAwsMskIam(): KafkaProtocolBuilder;
    saslAwsMskIamProfile(arg0: string): KafkaProtocolBuilder;
    saslAwsMskIamRole(arg0: string): KafkaProtocolBuilder;
    saslAwsMskIamRole(arg0: string, arg1: string): KafkaProtocolBuilder;
    saslAwsMskIamRole(arg0: string, arg1: string, arg2: string): KafkaProtocolBuilder;
    saslAwsMskIamRole(arg0: string, arg1: string, arg2: string, arg3: string): KafkaProtocolBuilder;
    saslGssapi(arg0: string, arg1: string, arg2: string): KafkaProtocolBuilder;
    saslOauthBearer(arg0: string, arg1: string, arg2: string): KafkaProtocolBuilder;
    saslOauthBearer(arg0: string, arg1: string, arg2: string, arg3: string): KafkaProtocolBuilder;
    saslPlain(arg0: string, arg1: string): KafkaProtocolBuilder;
    saslScramSha256(arg0: string, arg1: string): KafkaProtocolBuilder;
    saslScramSha512(arg0: string, arg1: string): KafkaProtocolBuilder;
    schemaRegistry(arg0: string): KafkaProtocolBuilder;
    schemaRegistryBasicAuth(arg0: string, arg1: string): KafkaProtocolBuilder;
    schemaRegistryProperties(arg0: java.util.Map<string, string>): KafkaProtocolBuilder;
    schemaRegistryProperty(arg0: string, arg1: string): KafkaProtocolBuilder;
    toString(): string;
    trustStore(arg0: string, arg1: string): KafkaProtocolBuilder;
    trustStore(arg0: string, arg1: string, arg2: string): KafkaProtocolBuilder;
    useTls(): KafkaProtocolBuilder;
  } // end KafkaProtocolBuilder
} // end namespace io.gatling.javaapi.kafka
declare namespace io.gatling.javaapi.kafka {
  class RequestReplyActionBuilder$Base /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
    value(arg0: SchemaBody): RequestReplyActionBuilder;
    value(arg0: io.gatling.javaapi.core.Body): RequestReplyActionBuilder;
  } // end RequestReplyActionBuilder$Base
} // end namespace io.gatling.javaapi.kafka
declare namespace io.gatling.javaapi.kafka {
  class RequestReplyActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): RequestReplyActionBuilder;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): RequestReplyActionBuilder;
    decodeAvroReply(): RequestReplyActionBuilder;
    decodeJsonSchemaReply(): RequestReplyActionBuilder;
    decodeProtobufReply(): RequestReplyActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    header(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): RequestReplyActionBuilder;
    header(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): RequestReplyActionBuilder;
    header(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): RequestReplyActionBuilder;
    header(arg0: string, arg1: string): RequestReplyActionBuilder;
    key(arg0: Func<io.gatling.javaapi.core.Session, string>): RequestReplyActionBuilder;
    key(arg0: SchemaBody): RequestReplyActionBuilder;
    key(arg0: io.gatling.javaapi.core.Body): RequestReplyActionBuilder;
    key(arg0: string): RequestReplyActionBuilder;
    partition(arg0: Func<io.gatling.javaapi.core.Session, int | null>): RequestReplyActionBuilder;
    partition(arg0: int): RequestReplyActionBuilder;
    partition(arg0: string): RequestReplyActionBuilder;
    replyTimeout(arg0: java.time.Duration): RequestReplyActionBuilder;
    replyTimeout(arg0: long): RequestReplyActionBuilder;
    subscribe(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: Func<io.gatling.javaapi.core.Session, string>
    ): RequestReplyActionBuilder;
    subscribe(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: string
    ): RequestReplyActionBuilder;
    subscribe(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: string,
      arg2: Func<io.gatling.javaapi.core.Session, string>
    ): RequestReplyActionBuilder;
    subscribe(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: string,
      arg2: string
    ): RequestReplyActionBuilder;
    subscribe(arg0: SubscribeActionBuilder): RequestReplyActionBuilder;
    subscribe(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: Func<io.gatling.javaapi.core.Session, string>
    ): RequestReplyActionBuilder;
    subscribe(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: string
    ): RequestReplyActionBuilder;
    subscribe(
      arg0: string,
      arg1: string,
      arg2: Func<io.gatling.javaapi.core.Session, string>
    ): RequestReplyActionBuilder;
    subscribe(arg0: string, arg1: string, arg2: string): RequestReplyActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end RequestReplyActionBuilder
} // end namespace io.gatling.javaapi.kafka
declare namespace io.gatling.javaapi.kafka {
  class SchemaBody /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.kafka.schema.SchemaBody*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end SchemaBody
} // end namespace io.gatling.javaapi.kafka
declare namespace io.gatling.javaapi.kafka {
  class SendActionBuilder$Base /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
    value(arg0: SchemaBody): SendActionBuilder;
    value(arg0: io.gatling.javaapi.core.Body): SendActionBuilder;
  } // end SendActionBuilder$Base
} // end namespace io.gatling.javaapi.kafka
declare namespace io.gatling.javaapi.kafka {
  class SendActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    header(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): SendActionBuilder;
    header(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): SendActionBuilder;
    header(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): SendActionBuilder;
    header(arg0: string, arg1: string): SendActionBuilder;
    key(arg0: Func<io.gatling.javaapi.core.Session, string>): SendActionBuilder;
    key(arg0: SchemaBody): SendActionBuilder;
    key(arg0: io.gatling.javaapi.core.Body): SendActionBuilder;
    key(arg0: string): SendActionBuilder;
    partition(arg0: Func<io.gatling.javaapi.core.Session, int | null>): SendActionBuilder;
    partition(arg0: int): SendActionBuilder;
    partition(arg0: string): SendActionBuilder;
    subscribe(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: Func<io.gatling.javaapi.core.Session, string>
    ): SendActionBuilder;
    subscribe(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: string
    ): SendActionBuilder;
    subscribe(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: string,
      arg2: Func<io.gatling.javaapi.core.Session, string>
    ): SendActionBuilder;
    subscribe(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string, arg2: string): SendActionBuilder;
    subscribe(arg0: SubscribeActionBuilder): SendActionBuilder;
    subscribe(
      arg0: string,
      arg1: Func<io.gatling.javaapi.core.Session, string>,
      arg2: Func<io.gatling.javaapi.core.Session, string>
    ): SendActionBuilder;
    subscribe(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>, arg2: string): SendActionBuilder;
    subscribe(arg0: string, arg1: string, arg2: Func<io.gatling.javaapi.core.Session, string>): SendActionBuilder;
    subscribe(arg0: string, arg1: string, arg2: string): SendActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end SendActionBuilder
} // end namespace io.gatling.javaapi.kafka
declare namespace io.gatling.javaapi.kafka {
  class SubscribeActionBuilder$Base /* extends java.lang.Object*/ {
    correlationId(arg0: Func<io.gatling.javaapi.core.Session, string>): SubscribeActionBuilder;
    correlationId(arg0: string): SubscribeActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end SubscribeActionBuilder$Base
} // end namespace io.gatling.javaapi.kafka
declare namespace io.gatling.javaapi.kafka {
  class SubscribeActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): SubscribeActionBuilder;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): SubscribeActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    startTimestampFrom(arg0: string): SubscribeActionBuilder;
    timeout(arg0: java.time.Duration): SubscribeActionBuilder;
    timeout(arg0: long): SubscribeActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end SubscribeActionBuilder
} // end namespace io.gatling.javaapi.kafka
declare namespace io.gatling.javaapi.mqtt {
  class ConnectActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end ConnectActionBuilder
} // end namespace io.gatling.javaapi.mqtt
declare namespace io.gatling.javaapi.mqtt {
  class LastWillBuilder /* extends java.lang.Object*/ {
    asScala(): any; /*io.gatling.mqtt.protocol.LastWillBuilder*/
    contentType(arg0: Func<io.gatling.javaapi.core.Session, string>): LastWillBuilder;
    contentType(arg0: string): LastWillBuilder;
    correlationData(arg0: Func<io.gatling.javaapi.core.Session, string>): LastWillBuilder;
    correlationData(arg0: string): LastWillBuilder;
    correlationDataBytes(arg0: Func<io.gatling.javaapi.core.Session, bytearray>): LastWillBuilder;
    correlationDataBytes(arg0: bytearray): LastWillBuilder;
    delayInterval(arg0: java.time.Duration): LastWillBuilder;
    delayInterval(arg0: long): LastWillBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    messageExpiryInterval(arg0: java.time.Duration): LastWillBuilder;
    messageExpiryInterval(arg0: long): LastWillBuilder;
    payloadFormatUtf8(): LastWillBuilder;
    qosAtLeastOnce(): LastWillBuilder;
    qosAtMostOnce(): LastWillBuilder;
    qosExactlyOnce(): LastWillBuilder;
    responseTopic(arg0: Func<io.gatling.javaapi.core.Session, string>): LastWillBuilder;
    responseTopic(arg0: string): LastWillBuilder;
    retain(arg0: boolean): LastWillBuilder;
    toString(): string;
    userProperty(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): LastWillBuilder;
    userProperty(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): LastWillBuilder;
    userProperty(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): LastWillBuilder;
    userProperty(arg0: string, arg1: string): LastWillBuilder;
  } // end LastWillBuilder
} // end namespace io.gatling.javaapi.mqtt
declare namespace io.gatling.javaapi.mqtt {
  class Mqtt /* extends MqttProtocolBuilder*/ {
    asyncNameResolution<T>(...arg0: string[]): T;
    asyncNameResolution<T>(arg0: any /*java.net.InetSocketAddress*/[]): T;
    broker<T>(arg0: string, arg1: int): T;
    cleanSession<T>(arg0: boolean): T;
    clientId<T>(arg0: Func<io.gatling.javaapi.core.Session, string>): T;
    clientId<T>(arg0: string): T;
    connectTimeout<T>(arg0: java.time.Duration): T;
    connectTimeout<T>(arg0: long): T;
    connectUserProperty<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    connectUserProperty<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    connectUserProperty<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    connectUserProperty<T>(arg0: string, arg1: string): T;
    correlateBy<T>(arg0: io.gatling.javaapi.core.CheckBuilder): T;
    correlateByCorrelationData<T>(): T;
    credentials<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    credentials<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    credentials<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    credentials<T>(arg0: string, arg1: string): T;
    equals(arg0: any /*java.lang.Object*/): boolean;
    keepAlive<T>(arg0: java.time.Duration): T;
    keepAlive<T>(arg0: long): T;
    lastWill<T>(arg0: LastWillBuilder): T;
    mqttVersion_3_1<T>(): T;
    mqttVersion_3_1_1<T>(): T;
    mqttVersion_5<T>(): T;
    perUserKeyManagerFactory<T>(arg0: Func<long | null, any /*javax.net.ssl.KeyManagerFactory*/>): T;
    perUserKeyManagerFactory<T>(arg0: string): T;
    perUserKeyManagerFactory<T>(arg0: string, arg1: string): T;
    perUserNameResolution<T>(): T;
    processUnmatchedMessages(
      arg0: string,
      arg1: BiFunction<
        java.util.List<io.gatling.mqtt.action.MqttInboundMessage>,
        io.gatling.javaapi.core.Session,
        io.gatling.javaapi.core.Session
      >
    ): io.gatling.javaapi.core.ActionBuilder;
    protocol(): any; /*io.gatling.core.protocol.Protocol*/
    publishUserProperty<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    publishUserProperty<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    publishUserProperty<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    publishUserProperty<T>(arg0: string, arg1: string): T;
    qosAtLeastOnce<T>(): T;
    qosAtMostOnce<T>(): T;
    qosExactlyOnce<T>(): T;
    reconnectAttemptsMax<T>(arg0: int): T;
    reconnectBackoffMultiplier<T>(arg0: float): T;
    reconnectDelay<T>(arg0: java.time.Duration): T;
    reconnectDelay<T>(arg0: long): T;
    resendAttemptsMax<T>(arg0: int): T;
    resendBackoffMultiplier<T>(arg0: float): T;
    resendDelay<T>(arg0: java.time.Duration): T;
    resendDelay<T>(arg0: long): T;
    retain<T>(arg0: boolean): T;
    sessionExpiryInterval<T>(arg0: java.time.Duration): T;
    sessionExpiryInterval<T>(arg0: long): T;
    subscribeTimeout<T>(arg0: java.time.Duration): T;
    subscribeTimeout<T>(arg0: long): T;
    timeoutCheckInterval<T>(arg0: java.time.Duration): T;
    timeoutCheckInterval<T>(arg0: long): T;
    toString(): string;
    unmatchedInboundMessageBufferSize<T>(arg0: int): T;
    useTls<T>(arg0: boolean): T;
    waitForMessages(): WaitForMessagesActionBuilder;
  } // end Mqtt
} // end namespace io.gatling.javaapi.mqtt
declare namespace io.gatling.javaapi.mqtt {
  class MqttBuilder /* extends java.lang.Object*/ {
    connect(): ConnectActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    publish(arg0: Func<io.gatling.javaapi.core.Session, string>): PublishActionBuilder$Base;
    publish(arg0: string): PublishActionBuilder$Base;
    subscribe(arg0: Func<io.gatling.javaapi.core.Session, string>): SubscribeActionBuilder;
    subscribe(arg0: string): SubscribeActionBuilder;
    toString(): string;
    unsubscribe(arg0: Func<io.gatling.javaapi.core.Session, string>): UnsubscribeActionBuilder;
    unsubscribe(arg0: string): UnsubscribeActionBuilder;
  } // end MqttBuilder
} // end namespace io.gatling.javaapi.mqtt
declare namespace io.gatling.javaapi.mqtt {
  class MqttDsl /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end MqttDsl
} // end namespace io.gatling.javaapi.mqtt
declare namespace io.gatling.javaapi.mqtt {
  class MqttProtocolBuilder /* extends MqttProtocolBuilderBase<any, any> implements io.gatling.javaapi.core.ProtocolBuilder*/ {
    asyncNameResolution<T>(...arg0: string[]): T;
    asyncNameResolution<T>(arg0: any /*java.net.InetSocketAddress*/[]): T;
    broker<T>(arg0: string, arg1: int): T;
    cleanSession<T>(arg0: boolean): T;
    clientId<T>(arg0: Func<io.gatling.javaapi.core.Session, string>): T;
    clientId<T>(arg0: string): T;
    connectTimeout<T>(arg0: java.time.Duration): T;
    connectTimeout<T>(arg0: long): T;
    connectUserProperty<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    connectUserProperty<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    connectUserProperty<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    connectUserProperty<T>(arg0: string, arg1: string): T;
    correlateBy<T>(arg0: io.gatling.javaapi.core.CheckBuilder): T;
    correlateByCorrelationData<T>(): T;
    credentials<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    credentials<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    credentials<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    credentials<T>(arg0: string, arg1: string): T;
    equals(arg0: any /*java.lang.Object*/): boolean;
    keepAlive<T>(arg0: java.time.Duration): T;
    keepAlive<T>(arg0: long): T;
    lastWill<T>(arg0: LastWillBuilder): T;
    mqttVersion_3_1<T>(): T;
    mqttVersion_3_1_1<T>(): T;
    mqttVersion_5<T>(): T;
    perUserKeyManagerFactory<T>(arg0: Func<long | null, any /*javax.net.ssl.KeyManagerFactory*/>): T;
    perUserKeyManagerFactory<T>(arg0: string): T;
    perUserKeyManagerFactory<T>(arg0: string, arg1: string): T;
    perUserNameResolution<T>(): T;
    protocol(): any; /*io.gatling.core.protocol.Protocol*/
    publishUserProperty<T>(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): T;
    publishUserProperty<T>(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): T;
    publishUserProperty<T>(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): T;
    publishUserProperty<T>(arg0: string, arg1: string): T;
    qosAtLeastOnce<T>(): T;
    qosAtMostOnce<T>(): T;
    qosExactlyOnce<T>(): T;
    reconnectAttemptsMax<T>(arg0: int): T;
    reconnectBackoffMultiplier<T>(arg0: float): T;
    reconnectDelay<T>(arg0: java.time.Duration): T;
    reconnectDelay<T>(arg0: long): T;
    resendAttemptsMax<T>(arg0: int): T;
    resendBackoffMultiplier<T>(arg0: float): T;
    resendDelay<T>(arg0: java.time.Duration): T;
    resendDelay<T>(arg0: long): T;
    retain<T>(arg0: boolean): T;
    sessionExpiryInterval<T>(arg0: java.time.Duration): T;
    sessionExpiryInterval<T>(arg0: long): T;
    subscribeTimeout<T>(arg0: java.time.Duration): T;
    subscribeTimeout<T>(arg0: long): T;
    timeoutCheckInterval<T>(arg0: java.time.Duration): T;
    timeoutCheckInterval<T>(arg0: long): T;
    toString(): string;
    unmatchedInboundMessageBufferSize<T>(arg0: int): T;
    useTls<T>(arg0: boolean): T;
  } // end MqttProtocolBuilder
} // end namespace io.gatling.javaapi.mqtt
declare namespace io.gatling.javaapi.mqtt {
  class PublishActionBuilder$Base /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    message(arg0: io.gatling.javaapi.core.Body): PublishActionBuilder;
    toString(): string;
  } // end PublishActionBuilder$Base
} // end namespace io.gatling.javaapi.mqtt
declare namespace io.gatling.javaapi.mqtt {
  class PublishActionBuilder$Checkable /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): PublishActionBuilder;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): PublishActionBuilder;
    contentType(arg0: Func<io.gatling.javaapi.core.Session, string>): PublishActionBuilder$Checkable;
    contentType(arg0: string): PublishActionBuilder$Checkable;
    correlationData(arg0: Func<io.gatling.javaapi.core.Session, string>): PublishActionBuilder$Checkable;
    correlationData(arg0: string): PublishActionBuilder$Checkable;
    correlationDataBytes(arg0: Func<io.gatling.javaapi.core.Session, bytearray>): PublishActionBuilder$Checkable;
    correlationDataBytes(arg0: bytearray): PublishActionBuilder$Checkable;
    equals(arg0: any /*java.lang.Object*/): boolean;
    messageExpiryInterval(arg0: java.time.Duration): PublishActionBuilder$Checkable;
    messageExpiryInterval(arg0: long): PublishActionBuilder$Checkable;
    payloadFormatUtf8(): PublishActionBuilder$Checkable;
    qosAtLeastOnce(): PublishActionBuilder$Checkable;
    qosAtMostOnce(): PublishActionBuilder$Checkable;
    qosExactlyOnce(): PublishActionBuilder$Checkable;
    responseTopic(arg0: Func<io.gatling.javaapi.core.Session, string>): PublishActionBuilder$Checkable;
    responseTopic(arg0: string): PublishActionBuilder$Checkable;
    retain(arg0: boolean): PublishActionBuilder$Checkable;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
    userProperty(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): PublishActionBuilder$Checkable;
    userProperty(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): PublishActionBuilder$Checkable;
    userProperty(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): PublishActionBuilder$Checkable;
    userProperty(arg0: string, arg1: string): PublishActionBuilder$Checkable;
  } // end PublishActionBuilder$Checkable
} // end namespace io.gatling.javaapi.mqtt
declare namespace io.gatling.javaapi.mqtt {
  class PublishActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    await(arg0: java.time.Duration): PublishActionBuilder$Checkable;
    await(
      arg0: java.time.Duration,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): PublishActionBuilder$Checkable;
    await(arg0: java.time.Duration, arg1: string): PublishActionBuilder$Checkable;
    await(arg0: long): PublishActionBuilder$Checkable;
    await(arg0: long, arg1: Func<io.gatling.javaapi.core.Session, string>): PublishActionBuilder$Checkable;
    await(arg0: long, arg1: string): PublishActionBuilder$Checkable;
    contentType(arg0: Func<io.gatling.javaapi.core.Session, string>): PublishActionBuilder;
    contentType(arg0: string): PublishActionBuilder;
    correlationData(arg0: Func<io.gatling.javaapi.core.Session, string>): PublishActionBuilder;
    correlationData(arg0: string): PublishActionBuilder;
    correlationDataBytes(arg0: Func<io.gatling.javaapi.core.Session, bytearray>): PublishActionBuilder;
    correlationDataBytes(arg0: bytearray): PublishActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    expect(arg0: java.time.Duration): PublishActionBuilder$Checkable;
    expect(
      arg0: java.time.Duration,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): PublishActionBuilder$Checkable;
    expect(arg0: java.time.Duration, arg1: string): PublishActionBuilder$Checkable;
    expect(arg0: long): PublishActionBuilder$Checkable;
    expect(arg0: long, arg1: Func<io.gatling.javaapi.core.Session, string>): PublishActionBuilder$Checkable;
    expect(arg0: long, arg1: string): PublishActionBuilder$Checkable;
    messageExpiryInterval(arg0: java.time.Duration): PublishActionBuilder;
    messageExpiryInterval(arg0: long): PublishActionBuilder;
    payloadFormatUtf8(): PublishActionBuilder;
    qosAtLeastOnce(): PublishActionBuilder;
    qosAtMostOnce(): PublishActionBuilder;
    qosExactlyOnce(): PublishActionBuilder;
    responseTopic(arg0: Func<io.gatling.javaapi.core.Session, string>): PublishActionBuilder;
    responseTopic(arg0: string): PublishActionBuilder;
    retain(arg0: boolean): PublishActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
    userProperty(
      arg0: Func<io.gatling.javaapi.core.Session, string>,
      arg1: Func<io.gatling.javaapi.core.Session, string>
    ): PublishActionBuilder;
    userProperty(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): PublishActionBuilder;
    userProperty(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): PublishActionBuilder;
    userProperty(arg0: string, arg1: string): PublishActionBuilder;
  } // end PublishActionBuilder
} // end namespace io.gatling.javaapi.mqtt
declare namespace io.gatling.javaapi.mqtt {
  class SubscribeActionBuilder$Checkable /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    check(...arg0: io.gatling.javaapi.core.CheckBuilder[]): SubscribeActionBuilder;
    check(arg0: java.util.List<io.gatling.javaapi.core.CheckBuilder>): SubscribeActionBuilder;
    equals(arg0: any /*java.lang.Object*/): boolean;
    noLocal(): SubscribeActionBuilder$Checkable;
    qosAtLeastOnce(): SubscribeActionBuilder$Checkable;
    qosAtMostOnce(): SubscribeActionBuilder$Checkable;
    qosExactlyOnce(): SubscribeActionBuilder$Checkable;
    retainAsPublished(): SubscribeActionBuilder$Checkable;
    retainHandlingDontSend(): SubscribeActionBuilder$Checkable;
    retainHandlingSendAtNewSubscribe(): SubscribeActionBuilder$Checkable;
    retainHandlingSendAtSubscribe(): SubscribeActionBuilder$Checkable;
    subscriptionIdentifier(arg0: Func<io.gatling.javaapi.core.Session, int | null>): SubscribeActionBuilder$Checkable;
    subscriptionIdentifier(arg0: int): SubscribeActionBuilder$Checkable;
    subscriptionIdentifier(arg0: string): SubscribeActionBuilder$Checkable;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end SubscribeActionBuilder$Checkable
} // end namespace io.gatling.javaapi.mqtt
declare namespace io.gatling.javaapi.mqtt {
  class SubscribeActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    await(arg0: java.time.Duration): SubscribeActionBuilder$Checkable;
    await(arg0: long): SubscribeActionBuilder$Checkable;
    equals(arg0: any /*java.lang.Object*/): boolean;
    expect(arg0: java.time.Duration): SubscribeActionBuilder$Checkable;
    expect(arg0: long): SubscribeActionBuilder$Checkable;
    noLocal(): SubscribeActionBuilder;
    qosAtLeastOnce(): SubscribeActionBuilder;
    qosAtMostOnce(): SubscribeActionBuilder;
    qosExactlyOnce(): SubscribeActionBuilder;
    retainAsPublished(): SubscribeActionBuilder;
    retainHandlingDontSend(): SubscribeActionBuilder;
    retainHandlingSendAtNewSubscribe(): SubscribeActionBuilder;
    retainHandlingSendAtSubscribe(): SubscribeActionBuilder;
    subscriptionIdentifier(arg0: Func<io.gatling.javaapi.core.Session, int | null>): SubscribeActionBuilder;
    subscriptionIdentifier(arg0: int): SubscribeActionBuilder;
    subscriptionIdentifier(arg0: string): SubscribeActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end SubscribeActionBuilder
} // end namespace io.gatling.javaapi.mqtt
declare namespace io.gatling.javaapi.mqtt {
  class UnsubscribeActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end UnsubscribeActionBuilder
} // end namespace io.gatling.javaapi.mqtt
declare namespace io.gatling.javaapi.mqtt {
  class WaitForMessagesActionBuilder /* extends java.lang.Object implements io.gatling.javaapi.core.ActionBuilder*/ {
    asScala(): any; /*io.gatling.core.action.builder.ActionBuilder*/
    equals(arg0: any /*java.lang.Object*/): boolean;
    timeout(arg0: java.time.Duration): WaitForMessagesActionBuilder;
    timeout(arg0: long): WaitForMessagesActionBuilder;
    toChainBuilder(): io.gatling.javaapi.core.ChainBuilder;
    toString(): string;
  } // end WaitForMessagesActionBuilder
} // end namespace io.gatling.javaapi.mqtt
declare namespace io.gatling.mqtt.action {
  class MqttInboundMessage /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    fixedHeader(): io.netty.handler.codec.mqtt.MqttFixedHeader;
    payload(): bytearray;
    payloadUtf8String(): string;
    subscriptionIdentifiers(): java.util.List<int | null>;
    timestamp(): long;
    toString(): string;
    variableHeader(): io.netty.handler.codec.mqtt.MqttPublishVariableHeader;
  } // end MqttInboundMessage
} // end namespace io.gatling.mqtt.action
declare namespace io.grpc {
  class CallCredentials /* extends java.lang.Object*/ {
    applyRequestMetadata(
      arg0: any /*io.grpc.CallCredentials$RequestInfo*/,
      arg1: any /*java.util.concurrent.Executor*/,
      arg2: any /*io.grpc.CallCredentials$MetadataApplier*/
    ): void;
    equals(arg0: any /*java.lang.Object*/): boolean;
    thisUsesUnstableApi(): void;
    toString(): string;
  } // end CallCredentials
} // end namespace io.grpc
declare namespace io.grpc {
  class CallOptions /* extends java.lang.Object*/ {
    clearOnReadyThreshold(): CallOptions;
    equals(arg0: any /*java.lang.Object*/): boolean;
    getAuthority(): string;
    getCompressor(): string;
    getCredentials(): CallCredentials;
    getDeadline(): any; /*io.grpc.Deadline*/
    getExecutor(): any; /*java.util.concurrent.Executor*/
    getMaxInboundMessageSize(): int | null;
    getMaxOutboundMessageSize(): int | null;
    getOnReadyThreshold(): int | null;
    getOption<T>(arg0: any /*io.grpc.CallOptions$Key*/): T;
    getStreamTracerFactories(): java.util.List<any /*io.grpc.ClientStreamTracer$Factory*/>;
    isWaitForReady(): boolean;
    toString(): string;
    withAuthority(arg0: string): CallOptions;
    withCallCredentials(arg0: CallCredentials): CallOptions;
    withCompression(arg0: string): CallOptions;
    withDeadline(arg0: any /*io.grpc.Deadline*/): CallOptions;
    withDeadlineAfter(arg0: java.time.Duration): CallOptions;
    withDeadlineAfter(arg0: long, arg1: any /*java.util.concurrent.TimeUnit*/): CallOptions;
    withExecutor(arg0: any /*java.util.concurrent.Executor*/): CallOptions;
    withMaxInboundMessageSize(arg0: int): CallOptions;
    withMaxOutboundMessageSize(arg0: int): CallOptions;
    withOnReadyThreshold(arg0: int): CallOptions;
    withOption<T>(arg0: any /*io.grpc.CallOptions$Key*/, arg1: T): CallOptions;
    withStreamTracerFactory(arg0: any /*io.grpc.ClientStreamTracer$Factory*/): CallOptions;
    withWaitForReady(): CallOptions;
    withoutWaitForReady(): CallOptions;
  } // end CallOptions
} // end namespace io.grpc
declare namespace io.grpc {
  class ChannelCredentials /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
    withoutBearerTokens(): ChannelCredentials;
  } // end ChannelCredentials
} // end namespace io.grpc
declare namespace io.grpc {
  class Metadata$Key<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    name(): string;
    originalName(): string;
    toString(): string;
  } // end Metadata$Key
} // end namespace io.grpc
declare namespace io.grpc {
  class Metadata /* extends java.lang.Object*/ {
    containsKey(arg0: Metadata$Key<any /*java.lang.Object*/>): boolean;
    discardAll<T>(arg0: Metadata$Key<T>): void;
    equals(arg0: any /*java.lang.Object*/): boolean;
    get<T>(arg0: Metadata$Key<T>): T;
    getAll<T>(arg0: Metadata$Key<T>): java.lang.Iterable<T>;
    keys(): java.util.Set<string>;
    merge(arg0: Metadata): void;
    merge(arg0: Metadata, arg1: java.util.Set<Metadata$Key<any /*java.lang.Object*/>>): void;
    put<T>(arg0: Metadata$Key<T>, arg1: T): void;
    remove<T>(arg0: Metadata$Key<T>, arg1: T): boolean;
    removeAll<T>(arg0: Metadata$Key<T>): java.lang.Iterable<T>;
    toString(): string;
  } // end Metadata
} // end namespace io.grpc
declare namespace io.grpc {
  interface Metadata$AsciiMarshaller<T> {
    parseAsciiString(arg0: string): T;
    toAsciiString(arg0: T): string;
  } // end Metadata$AsciiMarshaller
} // end namespace io.grpc
declare namespace io.grpc {
  interface Metadata$BinaryMarshaller<T> {
    parseBytes(arg0: bytearray): T;
    toBytes(arg0: T): bytearray;
  } // end Metadata$BinaryMarshaller
} // end namespace io.grpc
declare namespace io.netty.handler.codec.http {
  class HttpHeaders /* extends java.lang.Object implements java.lang.Iterable<any>*/ {
    add(arg0: HttpHeaders): HttpHeaders;
    add(arg0: any /*java.lang.CharSequence*/, arg1: any /*java.lang.Object*/): HttpHeaders;
    add(arg0: any /*java.lang.CharSequence*/, arg1: java.lang.Iterable<any /*java.lang.Object*/>): HttpHeaders;
    add(arg0: string, arg1: any /*java.lang.Object*/): HttpHeaders;
    add(arg0: string, arg1: java.lang.Iterable<any /*java.lang.Object*/>): HttpHeaders;
    addInt(arg0: any /*java.lang.CharSequence*/, arg1: int): HttpHeaders;
    addShort(arg0: any /*java.lang.CharSequence*/, arg1: short): HttpHeaders;
    clear(): HttpHeaders;
    contains(arg0: any /*java.lang.CharSequence*/): boolean;
    contains(arg0: any /*java.lang.CharSequence*/, arg1: any /*java.lang.CharSequence*/, arg2: boolean): boolean;
    contains(arg0: string): boolean;
    contains(arg0: string, arg1: string, arg2: boolean): boolean;
    containsValue(arg0: any /*java.lang.CharSequence*/, arg1: any /*java.lang.CharSequence*/, arg2: boolean): boolean;
    copy(): HttpHeaders;
    entries(): java.util.List<any /*java.util.Map$Entry*/>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    forEach<T>(arg0: Consumer<T>): void;
    get(arg0: any /*java.lang.CharSequence*/): string;
    get(arg0: any /*java.lang.CharSequence*/, arg1: string): string;
    get(arg0: string): string;
    getAll(arg0: any /*java.lang.CharSequence*/): java.util.List<string>;
    getAll(arg0: string): java.util.List<string>;
    getAllAsString(arg0: any /*java.lang.CharSequence*/): java.util.List<string>;
    getAsString(arg0: any /*java.lang.CharSequence*/): string;
    getInt(arg0: any /*java.lang.CharSequence*/): int | null;
    getInt(arg0: any /*java.lang.CharSequence*/, arg1: int): int;
    getShort(arg0: any /*java.lang.CharSequence*/): short | null;
    getShort(arg0: any /*java.lang.CharSequence*/, arg1: short): short;
    getTimeMillis(arg0: any /*java.lang.CharSequence*/): long | null;
    getTimeMillis(arg0: any /*java.lang.CharSequence*/, arg1: long): long;
    isEmpty(): boolean;
    iterator(): java.util.Iterator<any /*java.util.Map$Entry*/>;
    iteratorAsString(): java.util.Iterator<any /*java.util.Map$Entry*/>;
    iteratorCharSequence(): java.util.Iterator<any /*java.util.Map$Entry*/>;
    names(): java.util.Set<string>;
    remove(arg0: any /*java.lang.CharSequence*/): HttpHeaders;
    remove(arg0: string): HttpHeaders;
    set(arg0: HttpHeaders): HttpHeaders;
    set(arg0: any /*java.lang.CharSequence*/, arg1: any /*java.lang.Object*/): HttpHeaders;
    set(arg0: any /*java.lang.CharSequence*/, arg1: java.lang.Iterable<any /*java.lang.Object*/>): HttpHeaders;
    set(arg0: string, arg1: any /*java.lang.Object*/): HttpHeaders;
    set(arg0: string, arg1: java.lang.Iterable<any /*java.lang.Object*/>): HttpHeaders;
    setAll(arg0: HttpHeaders): HttpHeaders;
    setInt(arg0: any /*java.lang.CharSequence*/, arg1: int): HttpHeaders;
    setShort(arg0: any /*java.lang.CharSequence*/, arg1: short): HttpHeaders;
    size(): int;
    spliterator(): any; /*java.util.Spliterator*/
    toString(): string;
    valueCharSequenceIterator(arg0: any /*java.lang.CharSequence*/): java.util.Iterator<any /*java.lang.CharSequence*/>;
    valueStringIterator(arg0: any /*java.lang.CharSequence*/): java.util.Iterator<string>;
  } // end HttpHeaders
} // end namespace io.netty.handler.codec.http
declare namespace io.netty.handler.codec.http {
  class HttpResponseStatus /* extends java.lang.Object implements java.lang.Comparable<any>*/ {
    code(): int;
    codeAsText(): any; /*io.netty.util.AsciiString*/
    codeClass(): any; /*io.netty.handler.codec.http.HttpStatusClass*/
    compareTo(arg0: HttpResponseStatus): int;
    equals(arg0: any /*java.lang.Object*/): boolean;
    reasonPhrase(): string;
    toString(): string;
  } // end HttpResponseStatus
} // end namespace io.netty.handler.codec.http
declare namespace io.netty.handler.codec.http.cookie {
  interface Cookie /* extends java.lang.Comparable<any>*/ {
    compareTo<T>(arg0: T): int;
    domain(): string;
    isHttpOnly(): boolean;
    isSecure(): boolean;
    maxAge(): long;
    name(): string;
    path(): string;
    setDomain(arg0: string): void;
    setHttpOnly(arg0: boolean): void;
    setMaxAge(arg0: long): void;
    setPath(arg0: string): void;
    setSecure(arg0: boolean): void;
    setValue(arg0: string): void;
    setWrap(arg0: boolean): void;
    value(): string;
    wrap(): boolean;
  } // end Cookie
} // end namespace io.netty.handler.codec.http.cookie
declare namespace io.netty.handler.codec.mqtt {
  /* enum */ class MqttMessageType /* extends java.lang.Enum<any>*/ {
    // CONNECT:MqttMessageType;
    // CONNACK:MqttMessageType;
    // PUBLISH:MqttMessageType;
    // PUBACK:MqttMessageType;
    // PUBREC:MqttMessageType;
    // PUBREL:MqttMessageType;
    // PUBCOMP:MqttMessageType;
    // SUBSCRIBE:MqttMessageType;
    // SUBACK:MqttMessageType;
    // UNSUBSCRIBE:MqttMessageType;
    // UNSUBACK:MqttMessageType;
    // PINGREQ:MqttMessageType;
    // PINGRESP:MqttMessageType;
    // DISCONNECT:MqttMessageType;
    // AUTH:MqttMessageType;

    compareTo<E>(arg0: E): int;
    describeConstable(): java.util.Optional<any /*java.lang.Enum$EnumDesc*/>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    getDeclaringClass<E>(): java.lang.Class<E>;
    name(): string;
    ordinal(): int;
    toString(): string;
    value(): int;
  } // end MqttMessageType
} // end namespace io.netty.handler.codec.mqtt
declare namespace io.netty.handler.codec.mqtt {
  /* enum */ class MqttQoS /* extends java.lang.Enum<any>*/ {
    // AT_MOST_ONCE:MqttQoS;
    // AT_LEAST_ONCE:MqttQoS;
    // EXACTLY_ONCE:MqttQoS;
    // FAILURE:MqttQoS;

    compareTo<E>(arg0: E): int;
    describeConstable(): java.util.Optional<any /*java.lang.Enum$EnumDesc*/>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    getDeclaringClass<E>(): java.lang.Class<E>;
    name(): string;
    ordinal(): int;
    toString(): string;
    value(): int;
  } // end MqttQoS
} // end namespace io.netty.handler.codec.mqtt
declare namespace io.netty.handler.codec.mqtt {
  class MqttFixedHeader /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    isDup(): boolean;
    isRetain(): boolean;
    messageType(): MqttMessageType;
    qosLevel(): MqttQoS;
    remainingLength(): int;
    toString(): string;
  } // end MqttFixedHeader
} // end namespace io.netty.handler.codec.mqtt
declare namespace io.netty.handler.codec.mqtt {
  class MqttProperties /* extends java.lang.Object*/ {
    add(arg0: any /*io.netty.handler.codec.mqtt.MqttProperties$MqttProperty*/): void;
    equals(arg0: any /*java.lang.Object*/): boolean;
    getProperties(arg0: int): java.util.List<any /*io.netty.handler.codec.mqtt.MqttProperties$MqttProperty*/>;
    getProperty(arg0: int): any; /*io.netty.handler.codec.mqtt.MqttProperties$MqttProperty*/
    isEmpty(): boolean;
    listAll(): java.util.Collection<any /*io.netty.handler.codec.mqtt.MqttProperties$MqttProperty*/>;
    toString(): string;
  } // end MqttProperties
} // end namespace io.netty.handler.codec.mqtt
declare namespace io.netty.handler.codec.mqtt {
  class MqttPublishVariableHeader /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    messageId(): int;
    packetId(): int;
    properties(): MqttProperties;
    toString(): string;
    topicName(): string;
  } // end MqttPublishVariableHeader
} // end namespace io.netty.handler.codec.mqtt
declare namespace java.lang {
  class String /* extends Object implements java.io.Serializable, Comparable<any>, CharSequence, java.lang.constant.Constable, java.lang.constant.ConstantDesc*/ {
    charAt(arg0: int): char;
    chars(): any; /*java.util.stream.IntStream*/
    codePointAt(arg0: int): int;
    codePointBefore(arg0: int): int;
    codePointCount(arg0: int, arg1: int): int;
    codePoints(): any; /*java.util.stream.IntStream*/
    compareTo(arg0: string): int;
    compareToIgnoreCase(arg0: string): int;
    concat(arg0: string): string;
    contains(arg0: any /*java.lang.CharSequence*/): boolean;
    contentEquals(arg0: any /*java.lang.CharSequence*/): boolean;
    contentEquals(arg0: any /*java.lang.StringBuffer*/): boolean;
    describeConstable(): java.util.Optional<string>;
    endsWith(arg0: string): boolean;
    equals(arg0: any /*java.lang.Object*/): boolean;
    equalsIgnoreCase(arg0: string): boolean;
    formatted(...arg0: any /*java.lang.Object*/[]): string;
    getBytes(): bytearray;
    getBytes(arg0: any /*java.nio.charset.Charset*/): bytearray;
    getBytes(arg0: int, arg1: int, arg2: bytearray, arg3: int): void;
    getBytes(arg0: string): bytearray;
    getChars(arg0: int, arg1: int, arg2: chararray, arg3: int): void;
    indent(arg0: int): string;
    indexOf(arg0: int): int;
    indexOf(arg0: int, arg1: int): int;
    indexOf(arg0: int, arg1: int, arg2: int): int;
    indexOf(arg0: string): int;
    indexOf(arg0: string, arg1: int): int;
    indexOf(arg0: string, arg1: int, arg2: int): int;
    intern(): string;
    isBlank(): boolean;
    isEmpty(): boolean;
    lastIndexOf(arg0: int): int;
    lastIndexOf(arg0: int, arg1: int): int;
    lastIndexOf(arg0: string): int;
    lastIndexOf(arg0: string, arg1: int): int;
    length(): int;
    lines(): java.util.stream.Stream<string>;
    matches(arg0: string): boolean;
    offsetByCodePoints(arg0: int, arg1: int): int;
    regionMatches(arg0: boolean, arg1: int, arg2: string, arg3: int, arg4: int): boolean;
    regionMatches(arg0: int, arg1: string, arg2: int, arg3: int): boolean;
    repeat(arg0: int): string;
    replace(arg0: any /*java.lang.CharSequence*/, arg1: any /*java.lang.CharSequence*/): string;
    replace(arg0: char, arg1: char): string;
    replaceAll(arg0: string, arg1: string): string;
    replaceFirst(arg0: string, arg1: string): string;
    resolveConstantDesc(arg0: any /*java.lang.invoke.MethodHandles$Lookup*/): string;
    split(arg0: string): string[];
    split(arg0: string, arg1: int): string[];
    splitWithDelimiters(arg0: string, arg1: int): string[];
    startsWith(arg0: string): boolean;
    startsWith(arg0: string, arg1: int): boolean;
    strip(): string;
    stripIndent(): string;
    stripLeading(): string;
    stripTrailing(): string;
    subSequence(arg0: int, arg1: int): any; /*java.lang.CharSequence*/
    substring(arg0: int): string;
    substring(arg0: int, arg1: int): string;
    toCharArray(): chararray;
    toLowerCase(): string;
    toLowerCase(arg0: any /*java.util.Locale*/): string;
    toString(): string;
    toUpperCase(): string;
    toUpperCase(arg0: any /*java.util.Locale*/): string;
    transform<R>(arg0: Func<string, R>): R;
    translateEscapes(): string;
    trim(): string;
  } // end String
} // end namespace java.lang
declare namespace java.lang {
  class System /* extends Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end System
} // end namespace java.lang
declare namespace java.lang {
  interface Comparable<T> {
    compareTo(arg0: T): int;
  } // end Comparable
} // end namespace java.lang
declare namespace java.lang {
  interface Iterable<T> {
    (): java.util.Iterator<T>;
    forEach?(arg0: Consumer<T>): void;
    spliterator?(): any /*java.util.Spliterator*/;
  } // end Iterable
} // end namespace java.lang
declare namespace java.lang {
  interface Runnable {
    (): void;
  } // end Runnable
} // end namespace java.lang
declare namespace java.time {
  class Duration /* extends java.lang.Object implements java.time.temporal.TemporalAmount, java.lang.Comparable<any>, java.io.Serializable*/ {
    abs(): Duration;
    addTo(arg0: any /*java.time.temporal.Temporal*/): any; /*java.time.temporal.Temporal*/
    compareTo(arg0: Duration): int;
    dividedBy(arg0: Duration): long;
    dividedBy(arg0: long): Duration;
    equals(arg0: any /*java.lang.Object*/): boolean;
    get(arg0: java.time.temporal.TemporalUnit): long;
    getNano(): int;
    getSeconds(): long;
    getUnits(): java.util.List<java.time.temporal.TemporalUnit>;
    isNegative(): boolean;
    isPositive(): boolean;
    isZero(): boolean;
    minus(arg0: Duration): Duration;
    minus(arg0: long, arg1: java.time.temporal.TemporalUnit): Duration;
    minusDays(arg0: long): Duration;
    minusHours(arg0: long): Duration;
    minusMillis(arg0: long): Duration;
    minusMinutes(arg0: long): Duration;
    minusNanos(arg0: long): Duration;
    minusSeconds(arg0: long): Duration;
    multipliedBy(arg0: long): Duration;
    negated(): Duration;
    plus(arg0: Duration): Duration;
    plus(arg0: long, arg1: java.time.temporal.TemporalUnit): Duration;
    plusDays(arg0: long): Duration;
    plusHours(arg0: long): Duration;
    plusMillis(arg0: long): Duration;
    plusMinutes(arg0: long): Duration;
    plusNanos(arg0: long): Duration;
    plusSeconds(arg0: long): Duration;
    subtractFrom(arg0: any /*java.time.temporal.Temporal*/): any; /*java.time.temporal.Temporal*/
    toDays(): long;
    toDaysPart(): long;
    toHours(): long;
    toHoursPart(): int;
    toMillis(): long;
    toMillisPart(): int;
    toMinutes(): long;
    toMinutesPart(): int;
    toNanos(): long;
    toNanosPart(): int;
    toSeconds(): long;
    toSecondsPart(): int;
    toString(): string;
    truncatedTo(arg0: java.time.temporal.TemporalUnit): Duration;
    withNanos(arg0: int): Duration;
    withSeconds(arg0: long): Duration;
  } // end Duration
} // end namespace java.time
declare namespace java.time.temporal {
  /* enum */ class ChronoUnit /* extends java.lang.Enum<any> implements TemporalUnit*/ {
    // NANOS:ChronoUnit;
    // MICROS:ChronoUnit;
    // MILLIS:ChronoUnit;
    // SECONDS:ChronoUnit;
    // MINUTES:ChronoUnit;
    // HOURS:ChronoUnit;
    // HALF_DAYS:ChronoUnit;
    // DAYS:ChronoUnit;
    // WEEKS:ChronoUnit;
    // MONTHS:ChronoUnit;
    // YEARS:ChronoUnit;
    // DECADES:ChronoUnit;
    // CENTURIES:ChronoUnit;
    // MILLENNIA:ChronoUnit;
    // ERAS:ChronoUnit;
    // FOREVER:ChronoUnit;

    addTo<R>(arg0: R, arg1: long): R;
    between(arg0: any /*java.time.temporal.Temporal*/, arg1: any /*java.time.temporal.Temporal*/): long;
    compareTo<E>(arg0: E): int;
    describeConstable(): java.util.Optional<any /*java.lang.Enum$EnumDesc*/>;
    equals(arg0: any /*java.lang.Object*/): boolean;
    getDeclaringClass<E>(): java.lang.Class<E>;
    getDuration(): java.time.Duration;
    isDateBased(): boolean;
    isDurationEstimated(): boolean;
    isSupportedBy(arg0: any /*java.time.temporal.Temporal*/): boolean;
    isTimeBased(): boolean;
    name(): string;
    ordinal(): int;
    toString(): string;
  } // end ChronoUnit
} // end namespace java.time.temporal
declare namespace java.time.temporal {
  interface TemporalUnit {
    addTo<R>(arg0: R, arg1: long): R;
    between(arg0: any /*java.time.temporal.Temporal*/, arg1: any /*java.time.temporal.Temporal*/): long;
    getDuration(): java.time.Duration;
    isDateBased(): boolean;
    isDurationEstimated(): boolean;
    isSupportedBy(arg0: any /*java.time.temporal.Temporal*/): boolean;
    isTimeBased(): boolean;
    toString(): string;
  } // end TemporalUnit
} // end namespace java.time.temporal
declare namespace java.util {
  class Optional<T> /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    filter(arg0: Predicate<T>): Optional<T>;
    flatMap<U>(arg0: Func<T, Optional<U>>): Optional<U>;
    get(): T;
    ifPresent(arg0: Consumer<T>): void;
    ifPresentOrElse(arg0: Consumer<T>, arg1: java.lang.Runnable): void;
    isEmpty(): boolean;
    isPresent(): boolean;
    map<U>(arg0: Func<T, U>): Optional<U>;
    or(arg0: Supplier<Optional<T>>): Optional<T>;
    orElse(arg0: T): T;
    orElseGet(arg0: Supplier<T>): T;
    orElseThrow(): T;
    orElseThrow<X>(arg0: Supplier<X>): T;
    stream(): java.util.stream.Stream<T>;
    toString(): string;
  } // end Optional
} // end namespace java.util
declare namespace java.util {
  interface Collection<E> /* extends java.lang.Iterable<E>*/ {
    add(arg0: E): boolean;
    addAll(arg0: Collection<E>): boolean;
    clear(): void;
    contains(arg0: any /*java.lang.Object*/): boolean;
    containsAll(arg0: Collection<any /*java.lang.Object*/>): boolean;
    equals(arg0: any /*java.lang.Object*/): boolean;
    forEach<T>(arg0: Consumer<T>): void;
    isEmpty(): boolean;
    iterator(): Iterator<E>;
    parallelStream(): java.util.stream.Stream<E>;
    remove(arg0: any /*java.lang.Object*/): boolean;
    removeAll(arg0: Collection<any /*java.lang.Object*/>): boolean;
    removeIf(arg0: Predicate<E>): boolean;
    retainAll(arg0: Collection<any /*java.lang.Object*/>): boolean;
    size(): int;
    spliterator(): any /*java.util.Spliterator*/;
    stream(): java.util.stream.Stream<E>;
    toArray(): any /*java.lang.Object*/[];
    toArray<T>(arg0: T[]): T[];
    toArray<T>(arg0: any /*java.util.function.IntFunction*/): T[];
  } // end Collection
} // end namespace java.util
declare namespace java.util {
  interface Iterator<E> {
    forEachRemaining(arg0: Consumer<E>): void;
    hasNext(): boolean;
    next(): E;
    remove(): void;
  } // end Iterator
} // end namespace java.util
declare namespace java.util {
  interface Set<E> /* extends Collection<E>*/ {
    // static copyOf<E>( arg0:Collection<E> ):Set<E>;
    // static of<E>(  ):Set<E>;
    // static of<E>( ...arg0:E[] ):Set<E>;
    // static of<E>( arg0:E ):Set<E>;
    // static of<E>( arg0:E, arg1:E ):Set<E>;
    // static of<E>( arg0:E, arg1:E, arg2:E ):Set<E>;
    // static of<E>( arg0:E, arg1:E, arg2:E, arg3:E ):Set<E>;
    // static of<E>( arg0:E, arg1:E, arg2:E, arg3:E, arg4:E ):Set<E>;
    // static of<E>( arg0:E, arg1:E, arg2:E, arg3:E, arg4:E, arg5:E ):Set<E>;
    // static of<E>( arg0:E, arg1:E, arg2:E, arg3:E, arg4:E, arg5:E, arg6:E ):Set<E>;
    // static of<E>( arg0:E, arg1:E, arg2:E, arg3:E, arg4:E, arg5:E, arg6:E, arg7:E ):Set<E>;
    // static of<E>( arg0:E, arg1:E, arg2:E, arg3:E, arg4:E, arg5:E, arg6:E, arg7:E, arg8:E ):Set<E>;
    // static of<E>( arg0:E, arg1:E, arg2:E, arg3:E, arg4:E, arg5:E, arg6:E, arg7:E, arg8:E, arg9:E ):Set<E>;
    add(arg0: E): boolean;
    addAll(arg0: Collection<E>): boolean;
    clear(): void;
    contains(arg0: any /*java.lang.Object*/): boolean;
    containsAll(arg0: Collection<any /*java.lang.Object*/>): boolean;
    equals(arg0: any /*java.lang.Object*/): boolean;
    forEach<T>(arg0: Consumer<T>): void;
    isEmpty(): boolean;
    iterator(): Iterator<E>;
    parallelStream(): java.util.stream.Stream<E>;
    remove(arg0: any /*java.lang.Object*/): boolean;
    removeAll(arg0: Collection<any /*java.lang.Object*/>): boolean;
    removeIf(arg0: Predicate<E>): boolean;
    retainAll(arg0: Collection<any /*java.lang.Object*/>): boolean;
    size(): int;
    spliterator(): any /*java.util.Spliterator*/;
    stream(): java.util.stream.Stream<E>;
    toArray(): any /*java.lang.Object*/[];
    toArray<T>(arg0: T[]): T[];
    toArray<T>(arg0: any /*java.util.function.IntFunction*/): T[];
  } // end Set
} // end namespace java.util
declare namespace java.util.stream {
  class Collectors /* extends java.lang.Object*/ {
    equals(arg0: any /*java.lang.Object*/): boolean;
    toString(): string;
  } // end Collectors
} // end namespace java.util.stream
declare namespace java.util.stream {
  interface Stream<T> /* extends BaseStream<T, any>*/ {
    allMatch(arg0: Predicate<T>): boolean;
    anyMatch(arg0: Predicate<T>): boolean;
    close(): void;
    collect<R>(arg0: Supplier<R>, arg1: BiConsumer<R, T>, arg2: BiConsumer<R, R>): R;
    collect<R>(arg0: any /*java.util.stream.Collector*/): R;
    count(): long;
    distinct(): Stream<T>;
    dropWhile(arg0: Predicate<T>): Stream<T>;
    filter(arg0: Predicate<T>): Stream<T>;
    findAny(): java.util.Optional<T>;
    findFirst(): java.util.Optional<T>;
    flatMap<R>(arg0: Func<T, Stream<R>>): Stream<R>;
    flatMapToDouble(arg0: Func<T, any /*java.util.stream.DoubleStream*/>): any /*java.util.stream.DoubleStream*/;
    flatMapToInt(arg0: Func<T, any /*java.util.stream.IntStream*/>): any /*java.util.stream.IntStream*/;
    flatMapToLong(arg0: Func<T, any /*java.util.stream.LongStream*/>): any /*java.util.stream.LongStream*/;
    forEach(arg0: Consumer<T>): void;
    forEachOrdered(arg0: Consumer<T>): void;
    gather<R>(arg0: any /*java.util.stream.Gatherer*/): Stream<R>;
    isParallel(): boolean;
    iterator(): java.util.Iterator<T>;
    limit(arg0: long): Stream<T>;
    map<R>(arg0: Func<T, R>): Stream<R>;
    mapMulti<R>(arg0: BiConsumer<T, Consumer<R>>): Stream<R>;
    mapMultiToDouble(
      arg0: BiConsumer<T, any /*java.util.function.DoubleConsumer*/>
    ): any /*java.util.stream.DoubleStream*/;
    mapMultiToInt(arg0: BiConsumer<T, any /*java.util.function.IntConsumer*/>): any /*java.util.stream.IntStream*/;
    mapMultiToLong(arg0: BiConsumer<T, any /*java.util.function.LongConsumer*/>): any /*java.util.stream.LongStream*/;
    mapToDouble(arg0: any /*java.util.function.ToDoubleFunction*/): any /*java.util.stream.DoubleStream*/;
    mapToInt(arg0: any /*java.util.function.ToIntFunction*/): any /*java.util.stream.IntStream*/;
    mapToLong(arg0: any /*java.util.function.ToLongFunction*/): any /*java.util.stream.LongStream*/;
    max(arg0: any /*java.util.Comparator*/): java.util.Optional<T>;
    min(arg0: any /*java.util.Comparator*/): java.util.Optional<T>;
    noneMatch(arg0: Predicate<T>): boolean;
    onClose<S>(arg0: java.lang.Runnable): S;
    parallel<S>(): S;
    peek(arg0: Consumer<T>): Stream<T>;
    reduce(arg0: BinaryOperator<T>): java.util.Optional<T>;
    reduce(arg0: T, arg1: BinaryOperator<T>): T;
    reduce<U>(arg0: U, arg1: BiFunction<U, T, U>, arg2: BinaryOperator<U>): U;
    sequential<S>(): S;
    skip(arg0: long): Stream<T>;
    sorted(): Stream<T>;
    sorted(arg0: any /*java.util.Comparator*/): Stream<T>;
    spliterator(): any /*java.util.Spliterator*/;
    takeWhile(arg0: Predicate<T>): Stream<T>;
    toArray(): any /*java.lang.Object*/[];
    toArray<A>(arg0: any /*java.util.function.IntFunction*/): A[];
    toList(): java.util.List<T>;
    unordered<S>(): S;
  } // end Stream
} // end namespace java.util.stream
interface BiConsumer<T, U> /*java.util.function.BiConsumer*/ {
  (arg0: T, arg1: U): void;
  andThen?(arg0: BiConsumer<T, U>): BiConsumer<T, U>;
} // end BiConsumer
interface BiFunction<T, U, R> /*java.util.function.BiFunction*/ {
  (arg0: T, arg1: U): R;
  andThen?<V>(arg0: Func<R, V>): BiFunction<T, U, V>;
} // end BiFunction
interface BiPredicate<T, U> /*java.util.function.BiPredicate*/ {
  (arg0: T, arg1: U): boolean;
  and?(arg0: BiPredicate<T, U>): BiPredicate<T, U>;
  negate?(): BiPredicate<T, U>;
  or?(arg0: BiPredicate<T, U>): BiPredicate<T, U>;
} // end BiPredicate
interface BinaryOperator<T> /*java.util.function.BinaryOperator extends BiFunction<T, any, any>*/ {
  <R, U>(arg0: T, arg1: U): R;
  // static maxBy<T>( arg0:any /*java.util.Comparator*/ ):BinaryOperator<T>;
  // static minBy<T>( arg0:any /*java.util.Comparator*/ ):BinaryOperator<T>;
  andThen?<R, U, V>(arg0: Func<R, V>): BiFunction<T, U, V>;
} // end BinaryOperator
interface Consumer<T> /*java.util.function.Consumer*/ {
  (arg0: T): void;
  andThen?(arg0: Consumer<T>): Consumer<T>;
} // end Consumer
interface Func<T, R> /*java.util.function.Function*/ {
  (arg0: T): R;
  // static identity<T>(  ):Func<T, T>;
  andThen?<V>(arg0: Func<R, V>): Func<T, V>;
  compose?<V>(arg0: Func<V, T>): Func<V, R>;
} // end Func
interface Predicate<T> /*java.util.function.Predicate*/ {
  (arg0: T): boolean;
  // static isEqual<T>( arg0:any /*java.lang.Object*/ ):Predicate<T>;
  // static not<T>( arg0:Predicate<T> ):Predicate<T>;
  and?(arg0: Predicate<T>): Predicate<T>;
  negate?(): Predicate<T>;
  or?(arg0: Predicate<T>): Predicate<T>;
} // end Predicate
interface Supplier<T> /*java.util.function.Supplier*/ {
  (): T;
} // end Supplier
interface UnaryOperator<T> /*java.util.function.UnaryOperator extends Function<T, any>*/ {
  <R>(arg0: T): R;
  // static identity<T>(  ):UnaryOperator<T>;
  andThen?<R, V>(arg0: Func<R, V>): Func<T, V>;
  compose?<R, V>(arg0: Func<V, T>): Func<V, R>;
} // end UnaryOperator
