/*
 * Project: java2typescript - https://github.com/bsorrentino/java2typescript
 *
 * Author: bsorrentino
 *
 * TYPESCRIPT EXPORTED DECLARATIONS
 *
 */
/// <reference path="gatling.d.ts" preserve="true" />

interface ActionBuilderStatic {
  readonly class: any;
}

export const ActionBuilder: ActionBuilderStatic = Java.type("io.gatling.javaapi.core.ActionBuilder");

interface AddCookieStatic {
  readonly class: any;
}

export const AddCookie: AddCookieStatic = Java.type("io.gatling.javaapi.http.AddCookie");

interface AsLongAs$OnStatic {
  readonly class: any;
}

export const AsLongAs$On: AsLongAs$OnStatic = Java.type("io.gatling.javaapi.core.loop.AsLongAs$On");

interface AsLongAsDuring$OnStatic {
  readonly class: any;
}

export const AsLongAsDuring$On: AsLongAsDuring$OnStatic = Java.type("io.gatling.javaapi.core.loop.AsLongAsDuring$On");

interface AsLongAsDuringStatic {
  readonly class: any;
}

export const AsLongAsDuring: AsLongAsDuringStatic = Java.type("io.gatling.javaapi.core.loop.AsLongAsDuring");

interface AsLongAsStatic {
  readonly class: any;
}

export const AsLongAs: AsLongAsStatic = Java.type("io.gatling.javaapi.core.loop.AsLongAs");

interface Assertion$WithPathAndCountMetricStatic {
  readonly class: any;
}

export const Assertion$WithPathAndCountMetric: Assertion$WithPathAndCountMetricStatic = Java.type(
  "io.gatling.javaapi.core.Assertion$WithPathAndCountMetric"
);

interface Assertion$WithPathAndTargetStatic {
  readonly class: any;
}

export const Assertion$WithPathAndTarget: Assertion$WithPathAndTargetStatic = Java.type(
  "io.gatling.javaapi.core.Assertion$WithPathAndTarget"
);

interface Assertion$WithPathAndTimeMetricStatic {
  readonly class: any;
}

export const Assertion$WithPathAndTimeMetric: Assertion$WithPathAndTimeMetricStatic = Java.type(
  "io.gatling.javaapi.core.Assertion$WithPathAndTimeMetric"
);

interface Assertion$WithPathStatic {
  readonly class: any;
}

export const Assertion$WithPath: Assertion$WithPathStatic = Java.type("io.gatling.javaapi.core.Assertion$WithPath");

interface AssertionStatic {
  readonly class: any;
}

export const Assertion: AssertionStatic = Java.type("io.gatling.javaapi.core.Assertion");

interface Body$WithBytesStatic {
  readonly class: any;
  new (arg0: any /*io.gatling.core.body.BodyWithBytesExpression*/): io.gatling.javaapi.core.Body$WithBytes;
}

export const Body$WithBytes: Body$WithBytesStatic = Java.type("io.gatling.javaapi.core.Body$WithBytes");

interface Body$WithStringStatic {
  readonly class: any;
  new (arg0: any /*io.gatling.core.body.BodyWithStringExpression*/): io.gatling.javaapi.core.Body$WithString;
}

export const Body$WithString: Body$WithStringStatic = Java.type("io.gatling.javaapi.core.Body$WithString");

interface BodyPartStatic {
  readonly class: any;
}

export const BodyPart: BodyPartStatic = Java.type("io.gatling.javaapi.http.BodyPart");

interface BodyStatic {
  readonly class: any;
}

export const Body: BodyStatic = Java.type("io.gatling.javaapi.core.Body");

interface BrowserDslStatic {
  readonly class: any;
  // readonly browser:io.gatling.javaapi.browser.BrowserProtocolBuilder;
  readonly page: io.gatling.javaapi.browser.Page;
  browser(arg0: string): io.gatling.javaapi.browser.Browser;
  browser(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.browser.Browser;
  assertThat(arg0: io.gatling.javaapi.browser.Locator): io.gatling.javaapi.browser.LocatorAssertions;
  assertThat(arg0: io.gatling.javaapi.browser.Page): io.gatling.javaapi.browser.PageAssertions;
  browserClose(): io.gatling.javaapi.core.ActionBuilder;
  browserClosePage(): io.gatling.javaapi.core.ActionBuilder;
  browserExportCookiesToHttp(): io.gatling.javaapi.core.ActionBuilder;
  browserSwitchToPage(arg0: int): io.gatling.javaapi.core.ActionBuilder;
}

export const BrowserDsl: BrowserDslStatic = Java.type("io.gatling.javaapi.browser.BrowserDsl");

interface CallCredentialsStatic {
  readonly class: any;
  new (): io.grpc.CallCredentials;
}

export const CallCredentials: CallCredentialsStatic = Java.type("io.grpc.CallCredentials");

interface CallOptionsStatic {
  readonly class: any;
  readonly DEFAULT: io.grpc.CallOptions;
}

export const CallOptions: CallOptionsStatic = Java.type("io.grpc.CallOptions");

interface ChainBuilderStatic {
  readonly class: any;
  readonly EMPTY: io.gatling.javaapi.core.ChainBuilder;
}

export const ChainBuilder: ChainBuilderStatic = Java.type("io.gatling.javaapi.core.ChainBuilder");

interface ChannelCredentialsStatic {
  readonly class: any;
  new (): io.grpc.ChannelCredentials;
}

export const ChannelCredentials: ChannelCredentialsStatic = Java.type("io.grpc.ChannelCredentials");

interface CheckBuilder$CaptureGroupCheckBuilderStatic {
  readonly class: any;
}

export const CheckBuilder$CaptureGroupCheckBuilder: CheckBuilder$CaptureGroupCheckBuilderStatic = Java.type(
  "io.gatling.javaapi.core.CheckBuilder$CaptureGroupCheckBuilder"
);

interface CheckBuilder$FinalStatic {
  readonly class: any;
}

export const CheckBuilder$Final: CheckBuilder$FinalStatic = Java.type("io.gatling.javaapi.core.CheckBuilder$Final");

interface CheckBuilder$FindStatic {
  readonly class: any;
}

export const CheckBuilder$Find: CheckBuilder$FindStatic = Java.type("io.gatling.javaapi.core.CheckBuilder$Find");

interface CheckBuilder$JsonOfTypeFindStatic {
  readonly class: any;
}

export const CheckBuilder$JsonOfTypeFind: CheckBuilder$JsonOfTypeFindStatic = Java.type(
  "io.gatling.javaapi.core.CheckBuilder$JsonOfTypeFind"
);

interface CheckBuilder$JsonOfTypeMultipleFindStatic {
  readonly class: any;
}

export const CheckBuilder$JsonOfTypeMultipleFind: CheckBuilder$JsonOfTypeMultipleFindStatic = Java.type(
  "io.gatling.javaapi.core.CheckBuilder$JsonOfTypeMultipleFind"
);

interface CheckBuilder$MultipleFindStatic {
  readonly class: any;
}

export const CheckBuilder$MultipleFind: CheckBuilder$MultipleFindStatic = Java.type(
  "io.gatling.javaapi.core.CheckBuilder$MultipleFind"
);

interface CheckBuilder$ValidateStatic {
  readonly class: any;
}

export const CheckBuilder$Validate: CheckBuilder$ValidateStatic = Java.type(
  "io.gatling.javaapi.core.CheckBuilder$Validate"
);

interface CheckBuilderStatic {
  readonly class: any;
}

export const CheckBuilder: CheckBuilderStatic = Java.type("io.gatling.javaapi.core.CheckBuilder");

interface Choice$WithKey$ThenStatic {
  readonly class: any;
  new (arg0: any /*java.lang.Object*/): io.gatling.javaapi.core.Choice$WithKey$Then;
}

export const Choice$WithKey$Then: Choice$WithKey$ThenStatic = Java.type("io.gatling.javaapi.core.Choice$WithKey$Then");

interface Choice$WithKeyStatic {
  readonly class: any;
}

export const Choice$WithKey: Choice$WithKeyStatic = Java.type("io.gatling.javaapi.core.Choice$WithKey");

interface Choice$WithWeight$ThenStatic {
  readonly class: any;
  new (arg0: double): io.gatling.javaapi.core.Choice$WithWeight$Then;
}

export const Choice$WithWeight$Then: Choice$WithWeight$ThenStatic = Java.type(
  "io.gatling.javaapi.core.Choice$WithWeight$Then"
);

interface Choice$WithWeightStatic {
  readonly class: any;
  new (arg0: double, arg1: io.gatling.javaapi.core.ChainBuilder): io.gatling.javaapi.core.Choice$WithWeight;
}

export const Choice$WithWeight: Choice$WithWeightStatic = Java.type("io.gatling.javaapi.core.Choice$WithWeight");

interface ChoiceStatic {
  readonly class: any;
}

export const Choice: ChoiceStatic = Java.type("io.gatling.javaapi.core.Choice");

interface ChronoUnitStatic {
  readonly NANOS: java.time.temporal.ChronoUnit;
  readonly MICROS: java.time.temporal.ChronoUnit;
  readonly MILLIS: java.time.temporal.ChronoUnit;
  readonly SECONDS: java.time.temporal.ChronoUnit;
  readonly MINUTES: java.time.temporal.ChronoUnit;
  readonly HOURS: java.time.temporal.ChronoUnit;
  readonly HALF_DAYS: java.time.temporal.ChronoUnit;
  readonly DAYS: java.time.temporal.ChronoUnit;
  readonly WEEKS: java.time.temporal.ChronoUnit;
  readonly MONTHS: java.time.temporal.ChronoUnit;
  readonly YEARS: java.time.temporal.ChronoUnit;
  readonly DECADES: java.time.temporal.ChronoUnit;
  readonly CENTURIES: java.time.temporal.ChronoUnit;
  readonly MILLENNIA: java.time.temporal.ChronoUnit;
  readonly ERAS: java.time.temporal.ChronoUnit;
  readonly FOREVER: java.time.temporal.ChronoUnit;

  readonly class: any;
  valueOf<T>(arg0: java.lang.Class<T>, arg1: string): T;
  valueOf(arg0: string): java.time.temporal.ChronoUnit;
  values(): java.time.temporal.ChronoUnit[];
}

export const ChronoUnit: ChronoUnitStatic = Java.type("java.time.temporal.ChronoUnit");

interface ClosedInjectionStep$CompositeStatic {
  readonly class: any;
}

export const ClosedInjectionStep$Composite: ClosedInjectionStep$CompositeStatic = Java.type(
  "io.gatling.javaapi.core.ClosedInjectionStep$Composite"
);

interface ClosedInjectionStep$ConstantStatic {
  readonly class: any;
}

export const ClosedInjectionStep$Constant: ClosedInjectionStep$ConstantStatic = Java.type(
  "io.gatling.javaapi.core.ClosedInjectionStep$Constant"
);

interface ClosedInjectionStep$RampStatic {
  readonly class: any;
  new (arg0: int): io.gatling.javaapi.core.ClosedInjectionStep$Ramp;
}

export const ClosedInjectionStep$Ramp: ClosedInjectionStep$RampStatic = Java.type(
  "io.gatling.javaapi.core.ClosedInjectionStep$Ramp"
);

interface ClosedInjectionStep$RampToStatic {
  readonly class: any;
  new (arg0: int, arg1: int): io.gatling.javaapi.core.ClosedInjectionStep$RampTo;
}

export const ClosedInjectionStep$RampTo: ClosedInjectionStep$RampToStatic = Java.type(
  "io.gatling.javaapi.core.ClosedInjectionStep$RampTo"
);

interface ClosedInjectionStep$StairsStatic {
  readonly class: any;
}

export const ClosedInjectionStep$Stairs: ClosedInjectionStep$StairsStatic = Java.type(
  "io.gatling.javaapi.core.ClosedInjectionStep$Stairs"
);

interface ClosedInjectionStep$StairsWithTimeStatic {
  readonly class: any;
  new (arg0: int, arg1: int): io.gatling.javaapi.core.ClosedInjectionStep$StairsWithTime;
}

export const ClosedInjectionStep$StairsWithTime: ClosedInjectionStep$StairsWithTimeStatic = Java.type(
  "io.gatling.javaapi.core.ClosedInjectionStep$StairsWithTime"
);

interface ClosedInjectionStepStatic {
  readonly class: any;
}

export const ClosedInjectionStep: ClosedInjectionStepStatic = Java.type("io.gatling.javaapi.core.ClosedInjectionStep");

interface CollectorsStatic {
  readonly class: any;
  collectingAndThen<RR, R>(
    arg0: any /*java.util.stream.Collector*/,
    arg1: Func<R, RR>
  ): any /*java.util.stream.Collector*/;
  filtering<T>(arg0: Predicate<T>, arg1: any /*java.util.stream.Collector*/): any /*java.util.stream.Collector*/;
  toCollection<C>(arg0: Supplier<C>): any /*java.util.stream.Collector*/;
  partitioningBy<T>(arg0: Predicate<T>, arg1: any /*java.util.stream.Collector*/): any /*java.util.stream.Collector*/;
  groupingByConcurrent<K, T, M>(
    arg0: Func<T, K>,
    arg1: Supplier<M>,
    arg2: any /*java.util.stream.Collector*/
  ): any /*java.util.stream.Collector*/;
  groupingBy<K, T>(arg0: Func<T, K>, arg1: any /*java.util.stream.Collector*/): any /*java.util.stream.Collector*/;
  groupingByConcurrent<K, T>(
    arg0: Func<T, K>,
    arg1: any /*java.util.stream.Collector*/
  ): any /*java.util.stream.Collector*/;
  groupingBy<K, T, M>(
    arg0: Func<T, K>,
    arg1: Supplier<M>,
    arg2: any /*java.util.stream.Collector*/
  ): any /*java.util.stream.Collector*/;
  toMap<K, T, U, M>(
    arg0: Func<T, K>,
    arg1: Func<T, U>,
    arg2: BinaryOperator<U>,
    arg3: Supplier<M>
  ): any /*java.util.stream.Collector*/;
  toConcurrentMap<K, T, U, M>(
    arg0: Func<T, K>,
    arg1: Func<T, U>,
    arg2: BinaryOperator<U>,
    arg3: Supplier<M>
  ): any /*java.util.stream.Collector*/;
  toMap<K, T, U>(arg0: Func<T, K>, arg1: Func<T, U>): any /*java.util.stream.Collector*/;
  toMap<K, T, U>(arg0: Func<T, K>, arg1: Func<T, U>, arg2: BinaryOperator<U>): any /*java.util.stream.Collector*/;
  toUnmodifiableMap<K, T, U>(arg0: Func<T, K>, arg1: Func<T, U>): any /*java.util.stream.Collector*/;
  toUnmodifiableMap<K, T, U>(
    arg0: Func<T, K>,
    arg1: Func<T, U>,
    arg2: BinaryOperator<U>
  ): any /*java.util.stream.Collector*/;
  toConcurrentMap<K, T, U>(arg0: Func<T, K>, arg1: Func<T, U>): any /*java.util.stream.Collector*/;
  toConcurrentMap<K, T, U>(
    arg0: Func<T, K>,
    arg1: Func<T, U>,
    arg2: BinaryOperator<U>
  ): any /*java.util.stream.Collector*/;
  groupingBy<K, T>(arg0: Func<T, K>): any /*java.util.stream.Collector*/;
  groupingByConcurrent<K, T>(arg0: Func<T, K>): any /*java.util.stream.Collector*/;
  teeing<R2, R, R1>(
    arg0: any /*java.util.stream.Collector*/,
    arg1: any /*java.util.stream.Collector*/,
    arg2: BiFunction<R1, R2, R>
  ): any /*java.util.stream.Collector*/;
  flatMapping<T, U>(
    arg0: Func<T, java.util.stream.Stream<U>>,
    arg1: any /*java.util.stream.Collector*/
  ): any /*java.util.stream.Collector*/;
  mapping<T, U>(arg0: Func<T, U>, arg1: any /*java.util.stream.Collector*/): any /*java.util.stream.Collector*/;
  reducing<T, U>(arg0: U, arg1: Func<T, U>, arg2: BinaryOperator<U>): any /*java.util.stream.Collector*/;
  reducing<T>(arg0: T, arg1: BinaryOperator<T>): any /*java.util.stream.Collector*/;
  averagingDouble(arg0: any /*java.util.function.ToDoubleFunction*/): any /*java.util.stream.Collector*/;
  averagingInt(arg0: any /*java.util.function.ToIntFunction*/): any /*java.util.stream.Collector*/;
  averagingLong(arg0: any /*java.util.function.ToLongFunction*/): any /*java.util.stream.Collector*/;
  summingDouble(arg0: any /*java.util.function.ToDoubleFunction*/): any /*java.util.stream.Collector*/;
  summingInt(arg0: any /*java.util.function.ToIntFunction*/): any /*java.util.stream.Collector*/;
  counting(): any /*java.util.stream.Collector*/;
  summingLong(arg0: any /*java.util.function.ToLongFunction*/): any /*java.util.stream.Collector*/;
  summarizingDouble(arg0: any /*java.util.function.ToDoubleFunction*/): any /*java.util.stream.Collector*/;
  summarizingInt(arg0: any /*java.util.function.ToIntFunction*/): any /*java.util.stream.Collector*/;
  toList(): any /*java.util.stream.Collector*/;
  toUnmodifiableList(): any /*java.util.stream.Collector*/;
  summarizingLong(arg0: any /*java.util.function.ToLongFunction*/): any /*java.util.stream.Collector*/;
  partitioningBy<T>(arg0: Predicate<T>): any /*java.util.stream.Collector*/;
  maxBy(arg0: any /*java.util.Comparator*/): any /*java.util.stream.Collector*/;
  minBy(arg0: any /*java.util.Comparator*/): any /*java.util.stream.Collector*/;
  reducing<T>(arg0: BinaryOperator<T>): any /*java.util.stream.Collector*/;
  toSet(): any /*java.util.stream.Collector*/;
  toUnmodifiableSet(): any /*java.util.stream.Collector*/;
  joining(): any /*java.util.stream.Collector*/;
  joining(arg0: any /*java.lang.CharSequence*/): any /*java.util.stream.Collector*/;
  joining(
    arg0: any /*java.lang.CharSequence*/,
    arg1: any /*java.lang.CharSequence*/,
    arg2: any /*java.lang.CharSequence*/
  ): any /*java.util.stream.Collector*/;
}

export const Collectors: CollectorsStatic = Java.type("java.util.stream.Collectors");

interface ConnectActionBuilderStatic {
  readonly class: any;
}

export const ConnectActionBuilder: ConnectActionBuilderStatic = Java.type(
  "io.gatling.javaapi.mqtt.ConnectActionBuilder"
);

interface ConsumeActionBuilder$BaseStatic {
  readonly class: any;
}

export const ConsumeActionBuilder$Base: ConsumeActionBuilder$BaseStatic = Java.type(
  "io.gatling.javaapi.kafka.ConsumeActionBuilder$Base"
);

interface ConsumeActionBuilderStatic {
  readonly class: any;
}

export const ConsumeActionBuilder: ConsumeActionBuilderStatic = Java.type(
  "io.gatling.javaapi.kafka.ConsumeActionBuilder"
);

interface CookieStatic {
  readonly class: any;
  readonly UNDEFINED_MAX_AGE: long;
}

export const Cookie: CookieStatic = Java.type("io.netty.handler.codec.http.cookie.Cookie");

interface CoreDslStatic {
  readonly class: any;
  constantPauses: io.gatling.javaapi.core.PauseType;
  readonly deploymentInfo: any /*io.gatling.javaapi.core.DeploymentInfo*/;
  disabledPauses: io.gatling.javaapi.core.PauseType;
  exponentialPauses: io.gatling.javaapi.core.PauseType;
  readonly gzipBody: Func<io.gatling.javaapi.core.Body, io.gatling.javaapi.core.Body$WithBytes>;
  readonly slo: io.gatling.javaapi.core.Slo$Scopes;
  details(...arg0: string[]): io.gatling.javaapi.core.Assertion$WithPath;
  forAll(): io.gatling.javaapi.core.Assertion$WithPath;
  global(): io.gatling.javaapi.core.Assertion$WithPath;
  InputStreamBody(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.io.InputStream*/>
  ): io.gatling.javaapi.core.Body;
  ByteArrayBody(arg0: bytearray): io.gatling.javaapi.core.Body$WithBytes;
  ByteArrayBody(arg0: string): io.gatling.javaapi.core.Body$WithBytes;
  ByteArrayBody(arg0: Func<io.gatling.javaapi.core.Session, bytearray>): io.gatling.javaapi.core.Body$WithBytes;
  RawFileBody(arg0: string): io.gatling.javaapi.core.Body$WithBytes;
  RawFileBody(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.core.Body$WithBytes;
  ElFileBody(arg0: string): io.gatling.javaapi.core.Body$WithString;
  ElFileBody(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.core.Body$WithString;
  PebbleFileBody(arg0: string): io.gatling.javaapi.core.Body$WithString;
  PebbleFileBody(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.core.Body$WithString;
  PebbleStringBody(arg0: string): io.gatling.javaapi.core.Body$WithString;
  StringBody(arg0: string): io.gatling.javaapi.core.Body$WithString;
  StringBody(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.core.Body$WithString;
  crashLoadGenerator(arg0: string): io.gatling.javaapi.core.ChainBuilder;
  crashLoadGenerator(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.core.ChainBuilder;
  crashLoadGeneratorIf(arg0: string, arg1: string): io.gatling.javaapi.core.ChainBuilder;
  crashLoadGeneratorIf(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, boolean | null>
  ): io.gatling.javaapi.core.ChainBuilder;
  crashLoadGeneratorIf(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: string
  ): io.gatling.javaapi.core.ChainBuilder;
  crashLoadGeneratorIf(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: Func<io.gatling.javaapi.core.Session, boolean | null>
  ): io.gatling.javaapi.core.ChainBuilder;
  exec(
    arg0: io.gatling.javaapi.core.exec.Executable,
    ...arg1: io.gatling.javaapi.core.exec.Executable[]
  ): io.gatling.javaapi.core.ChainBuilder;
  exec(arg0: java.util.List<io.gatling.javaapi.core.ChainBuilder>): io.gatling.javaapi.core.ChainBuilder;
  exec(
    arg0: Func<io.gatling.javaapi.core.Session, io.gatling.javaapi.core.Session>
  ): io.gatling.javaapi.core.ChainBuilder;
  exitHere(): io.gatling.javaapi.core.ChainBuilder;
  exitHereIf(arg0: string): io.gatling.javaapi.core.ChainBuilder;
  exitHereIf(arg0: Func<io.gatling.javaapi.core.Session, boolean | null>): io.gatling.javaapi.core.ChainBuilder;
  exitHereIfFailed(): io.gatling.javaapi.core.ChainBuilder;
  feed(arg0: io.gatling.javaapi.core.FeederBuilder<any /*java.lang.Object*/>): io.gatling.javaapi.core.ChainBuilder;
  feed(
    arg0: io.gatling.javaapi.core.FeederBuilder<any /*java.lang.Object*/>,
    arg1: int
  ): io.gatling.javaapi.core.ChainBuilder;
  feed(
    arg0: io.gatling.javaapi.core.FeederBuilder<any /*java.lang.Object*/>,
    arg1: string
  ): io.gatling.javaapi.core.ChainBuilder;
  feed(
    arg0: io.gatling.javaapi.core.FeederBuilder<any /*java.lang.Object*/>,
    arg1: Func<io.gatling.javaapi.core.Session, int | null>
  ): io.gatling.javaapi.core.ChainBuilder;
  feed(arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>): io.gatling.javaapi.core.ChainBuilder;
  feed(
    arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>,
    arg1: int
  ): io.gatling.javaapi.core.ChainBuilder;
  feed(
    arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>,
    arg1: string
  ): io.gatling.javaapi.core.ChainBuilder;
  feed(
    arg0: java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>,
    arg1: Func<io.gatling.javaapi.core.Session, int | null>
  ): io.gatling.javaapi.core.ChainBuilder;
  feed(
    arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>
  ): io.gatling.javaapi.core.ChainBuilder;
  feed(
    arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>,
    arg1: int
  ): io.gatling.javaapi.core.ChainBuilder;
  feed(
    arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>,
    arg1: string
  ): io.gatling.javaapi.core.ChainBuilder;
  feed(
    arg0: Supplier<java.util.Iterator<java.util.Map<string, any /*java.lang.Object*/>>>,
    arg1: Func<io.gatling.javaapi.core.Session, int | null>
  ): io.gatling.javaapi.core.ChainBuilder;
  pace(arg0: string): io.gatling.javaapi.core.ChainBuilder;
  pace(arg0: string, arg1: string): io.gatling.javaapi.core.ChainBuilder;
  pace(arg0: string, arg1: string, arg2: string): io.gatling.javaapi.core.ChainBuilder;
  pace(arg0: java.time.Duration): io.gatling.javaapi.core.ChainBuilder;
  pace(arg0: java.time.Duration, arg1: string): io.gatling.javaapi.core.ChainBuilder;
  pace(arg0: java.time.Duration, arg1: java.time.Duration): io.gatling.javaapi.core.ChainBuilder;
  pace(arg0: java.time.Duration, arg1: java.time.Duration, arg2: string): io.gatling.javaapi.core.ChainBuilder;
  pace(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): io.gatling.javaapi.core.ChainBuilder;
  pace(
    arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg1: string
  ): io.gatling.javaapi.core.ChainBuilder;
  pace(
    arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>
  ): io.gatling.javaapi.core.ChainBuilder;
  pace(
    arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg2: string
  ): io.gatling.javaapi.core.ChainBuilder;
  pace(arg0: long): io.gatling.javaapi.core.ChainBuilder;
  pace(arg0: long, arg1: string): io.gatling.javaapi.core.ChainBuilder;
  pace(arg0: long, arg1: long): io.gatling.javaapi.core.ChainBuilder;
  pace(arg0: long, arg1: long, arg2: string): io.gatling.javaapi.core.ChainBuilder;
  pause(arg0: string): io.gatling.javaapi.core.ChainBuilder;
  pause(arg0: string, arg1: io.gatling.javaapi.core.PauseType): io.gatling.javaapi.core.ChainBuilder;
  pause(arg0: string, arg1: string): io.gatling.javaapi.core.ChainBuilder;
  pause(arg0: string, arg1: string, arg2: io.gatling.javaapi.core.PauseType): io.gatling.javaapi.core.ChainBuilder;
  pause(arg0: java.time.Duration): io.gatling.javaapi.core.ChainBuilder;
  pause(arg0: java.time.Duration, arg1: io.gatling.javaapi.core.PauseType): io.gatling.javaapi.core.ChainBuilder;
  pause(arg0: java.time.Duration, arg1: java.time.Duration): io.gatling.javaapi.core.ChainBuilder;
  pause(
    arg0: java.time.Duration,
    arg1: java.time.Duration,
    arg2: io.gatling.javaapi.core.PauseType
  ): io.gatling.javaapi.core.ChainBuilder;
  pause(arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>): io.gatling.javaapi.core.ChainBuilder;
  pause(
    arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg1: io.gatling.javaapi.core.PauseType
  ): io.gatling.javaapi.core.ChainBuilder;
  pause(
    arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>
  ): io.gatling.javaapi.core.ChainBuilder;
  pause(
    arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg2: io.gatling.javaapi.core.PauseType
  ): io.gatling.javaapi.core.ChainBuilder;
  pause(arg0: long): io.gatling.javaapi.core.ChainBuilder;
  pause(arg0: long, arg1: io.gatling.javaapi.core.PauseType): io.gatling.javaapi.core.ChainBuilder;
  pause(arg0: long, arg1: long): io.gatling.javaapi.core.ChainBuilder;
  pause(arg0: long, arg1: long, arg2: io.gatling.javaapi.core.PauseType): io.gatling.javaapi.core.ChainBuilder;
  rendezVous(arg0: int): io.gatling.javaapi.core.ChainBuilder;
  rendezVous(arg0: int, arg1: java.time.Duration): io.gatling.javaapi.core.ChainBuilder;
  rendezVous(arg0: int, arg1: long): io.gatling.javaapi.core.ChainBuilder;
  setInSession(arg0: string, arg1: string): io.gatling.javaapi.core.ChainBuilder;
  setInSession(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>,
    arg1: string
  ): io.gatling.javaapi.core.ChainBuilder;
  stopLoadGenerator(arg0: string): io.gatling.javaapi.core.ChainBuilder;
  stopLoadGenerator(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.core.ChainBuilder;
  stopLoadGeneratorIf(arg0: string, arg1: string): io.gatling.javaapi.core.ChainBuilder;
  stopLoadGeneratorIf(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, boolean | null>
  ): io.gatling.javaapi.core.ChainBuilder;
  stopLoadGeneratorIf(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: string
  ): io.gatling.javaapi.core.ChainBuilder;
  stopLoadGeneratorIf(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: Func<io.gatling.javaapi.core.Session, boolean | null>
  ): io.gatling.javaapi.core.ChainBuilder;
  regex(arg0: string): io.gatling.javaapi.core.CheckBuilder$CaptureGroupCheckBuilder;
  regex(
    arg0: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.core.CheckBuilder$CaptureGroupCheckBuilder;
  css(arg0: string): any /*io.gatling.javaapi.core.CheckBuilder$CssOfTypeMultipleFind*/;
  css(arg0: string, arg1: string): any /*io.gatling.javaapi.core.CheckBuilder$CssOfTypeMultipleFind*/;
  css(
    arg0: Func<io.gatling.javaapi.core.Session, string>
  ): any /*io.gatling.javaapi.core.CheckBuilder$CssOfTypeMultipleFind*/;
  css(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: string
  ): any /*io.gatling.javaapi.core.CheckBuilder$CssOfTypeMultipleFind*/;
  bodyBytes(): io.gatling.javaapi.core.CheckBuilder$Find<bytearray>;
  bodyStream(): io.gatling.javaapi.core.CheckBuilder$Find<any /*java.io.InputStream*/>;
  bodyLength(): io.gatling.javaapi.core.CheckBuilder$Find<int | null>;
  responseTimeInMillis(): io.gatling.javaapi.core.CheckBuilder$Find<int | null>;
  bodyString(): io.gatling.javaapi.core.CheckBuilder$Find<string>;
  md5(): io.gatling.javaapi.core.CheckBuilder$Find<string>;
  sha1(): io.gatling.javaapi.core.CheckBuilder$Find<string>;
  jmesPath(arg0: string): io.gatling.javaapi.core.CheckBuilder$JsonOfTypeFind;
  jmesPath(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.core.CheckBuilder$JsonOfTypeFind;
  jsonpJmesPath(arg0: string): io.gatling.javaapi.core.CheckBuilder$JsonOfTypeFind;
  jsonpJmesPath(
    arg0: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.core.CheckBuilder$JsonOfTypeFind;
  jsonPath(arg0: string): io.gatling.javaapi.core.CheckBuilder$JsonOfTypeMultipleFind;
  jsonPath(
    arg0: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.core.CheckBuilder$JsonOfTypeMultipleFind;
  jsonpJsonPath(arg0: string): io.gatling.javaapi.core.CheckBuilder$JsonOfTypeMultipleFind;
  jsonpJsonPath(
    arg0: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.core.CheckBuilder$JsonOfTypeMultipleFind;
  substring(arg0: string): io.gatling.javaapi.core.CheckBuilder$MultipleFind<int | null>;
  substring(
    arg0: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.core.CheckBuilder$MultipleFind<int | null>;
  xpath(arg0: string): io.gatling.javaapi.core.CheckBuilder$MultipleFind<string>;
  xpath(arg0: string, arg1: java.util.Map<string, string>): io.gatling.javaapi.core.CheckBuilder$MultipleFind<string>;
  xpath(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.core.CheckBuilder$MultipleFind<string>;
  xpath(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: java.util.Map<string, string>
  ): io.gatling.javaapi.core.CheckBuilder$MultipleFind<string>;
  form(
    arg0: string
  ): io.gatling.javaapi.core.CheckBuilder$MultipleFind<java.util.Map<string, any /*java.lang.Object*/>>;
  form(
    arg0: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.core.CheckBuilder$MultipleFind<java.util.Map<string, any /*java.lang.Object*/>>;
  onCase(arg0: any /*java.lang.Object*/): io.gatling.javaapi.core.Choice$WithKey$Then;
  percent(arg0: double): io.gatling.javaapi.core.Choice$WithWeight$Then;
  constantConcurrentUsers(arg0: int): io.gatling.javaapi.core.ClosedInjectionStep$Constant;
  rampConcurrentUsers(arg0: int): io.gatling.javaapi.core.ClosedInjectionStep$Ramp;
  incrementConcurrentUsers(arg0: int): io.gatling.javaapi.core.ClosedInjectionStep$Stairs;
  counter(arg0: string): io.gatling.javaapi.core.CounterBuilder;
  dummy(arg0: string, arg1: int): io.gatling.javaapi.core.DummyBuilder;
  dummy(arg0: string, arg1: string): io.gatling.javaapi.core.DummyBuilder;
  dummy(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, int | null>): io.gatling.javaapi.core.DummyBuilder;
  dummy(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: int): io.gatling.javaapi.core.DummyBuilder;
  dummy(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): io.gatling.javaapi.core.DummyBuilder;
  dummy(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: Func<io.gatling.javaapi.core.Session, int | null>
  ): io.gatling.javaapi.core.DummyBuilder;
  jsonFile(arg0: string): io.gatling.javaapi.core.FeederBuilder$FileBased<any /*java.lang.Object*/>;
  jsonlFile(arg0: string): io.gatling.javaapi.core.FeederBuilder$FileBased<any /*java.lang.Object*/>;
  csv(arg0: string): io.gatling.javaapi.core.FeederBuilder$SeparatedValues<string>;
  csv(arg0: string, arg1: char): io.gatling.javaapi.core.FeederBuilder$SeparatedValues<string>;
  separatedValues(arg0: string, arg1: char): io.gatling.javaapi.core.FeederBuilder$SeparatedValues<string>;
  separatedValues(arg0: string, arg1: char, arg2: char): io.gatling.javaapi.core.FeederBuilder$SeparatedValues<string>;
  ssv(arg0: string): io.gatling.javaapi.core.FeederBuilder$SeparatedValues<string>;
  ssv(arg0: string, arg1: char): io.gatling.javaapi.core.FeederBuilder$SeparatedValues<string>;
  tsv(arg0: string): io.gatling.javaapi.core.FeederBuilder$SeparatedValues<string>;
  tsv(arg0: string, arg1: char): io.gatling.javaapi.core.FeederBuilder$SeparatedValues<string>;
  arrayFeeder(
    arg0: java.util.Map<string, any /*java.lang.Object*/>[]
  ): io.gatling.javaapi.core.FeederBuilder<any /*java.lang.Object*/>;
  jsonUrl(arg0: string): io.gatling.javaapi.core.FeederBuilder<any /*java.lang.Object*/>;
  listFeeder(
    arg0: java.util.List<java.util.Map<string, any /*java.lang.Object*/>>
  ): io.gatling.javaapi.core.FeederBuilder<any /*java.lang.Object*/>;
  AllowList(...arg0: string[]): io.gatling.javaapi.core.Filter$AllowList;
  AllowList(arg0: java.util.List<string>): io.gatling.javaapi.core.Filter$AllowList;
  DenyList(...arg0: string[]): io.gatling.javaapi.core.Filter$DenyList;
  DenyList(arg0: java.util.List<string>): io.gatling.javaapi.core.Filter$DenyList;
  atOnceUsers(arg0: int): io.gatling.javaapi.core.OpenInjectionStep;
  nothingFor(arg0: java.time.Duration): io.gatling.javaapi.core.OpenInjectionStep;
  nothingFor(arg0: long): io.gatling.javaapi.core.OpenInjectionStep;
  constantUsersPerSec(arg0: double): io.gatling.javaapi.core.OpenInjectionStep$ConstantRate;
  rampUsers(arg0: int): io.gatling.javaapi.core.OpenInjectionStep$Ramp;
  rampUsersPerSec(arg0: double): io.gatling.javaapi.core.OpenInjectionStep$RampRate;
  incrementUsersPerSec(arg0: double): io.gatling.javaapi.core.OpenInjectionStep$Stairs;
  stressPeakUsers(arg0: int): io.gatling.javaapi.core.OpenInjectionStep$StressPeak;
  customPauses(arg0: Func<io.gatling.javaapi.core.Session, long | null>): io.gatling.javaapi.core.PauseType;
  normalPausesWithPercentageDuration(arg0: double): io.gatling.javaapi.core.PauseType;
  normalPausesWithStdDevDuration(arg0: java.time.Duration): io.gatling.javaapi.core.PauseType;
  uniformPausesPlusOrMinusDuration(arg0: java.time.Duration): io.gatling.javaapi.core.PauseType;
  uniformPausesPlusOrMinusPercentage(arg0: double): io.gatling.javaapi.core.PauseType;
  scenario(arg0: string): io.gatling.javaapi.core.ScenarioBuilder;
  sharedQueue(arg0: string): io.gatling.javaapi.core.SharedQueueBuilder;
  holdFor(arg0: java.time.Duration): io.gatling.javaapi.core.ThrottleStep;
  holdFor(arg0: long): io.gatling.javaapi.core.ThrottleStep;
  jumpToRps(arg0: int): io.gatling.javaapi.core.ThrottleStep;
  reachRps(arg0: int): io.gatling.javaapi.core.ThrottleStep$ReachIntermediate;
  doIf(arg0: string): io.gatling.javaapi.core.condition.DoIf$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIf(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
  ): io.gatling.javaapi.core.condition.DoIf$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIfEquals(
    arg0: string,
    arg1: any /*java.lang.Object*/
  ): io.gatling.javaapi.core.condition.DoIfEquals$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIfEquals(
    arg0: string,
    arg1: string
  ): io.gatling.javaapi.core.condition.DoIfEquals$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIfEquals(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
  ): io.gatling.javaapi.core.condition.DoIfEquals$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIfEquals(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>,
    arg1: any /*java.lang.Object*/
  ): io.gatling.javaapi.core.condition.DoIfEquals$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIfEquals(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>,
    arg1: string
  ): io.gatling.javaapi.core.condition.DoIfEquals$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIfEquals(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>,
    arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
  ): io.gatling.javaapi.core.condition.DoIfEquals$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIfEqualsOrElse(
    arg0: string,
    arg1: any /*java.lang.Object*/
  ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIfEqualsOrElse(
    arg0: string,
    arg1: string
  ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIfEqualsOrElse(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
  ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIfEqualsOrElse(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>,
    arg1: any /*java.lang.Object*/
  ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIfEqualsOrElse(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>,
    arg1: string
  ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIfEqualsOrElse(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>,
    arg1: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
  ): io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIfOrElse(arg0: string): io.gatling.javaapi.core.condition.DoIfOrElse$Then<io.gatling.javaapi.core.ChainBuilder>;
  doIfOrElse(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
  ): io.gatling.javaapi.core.condition.DoIfOrElse$Then<io.gatling.javaapi.core.ChainBuilder>;
  doSwitch(arg0: string): io.gatling.javaapi.core.condition.DoSwitch$On<io.gatling.javaapi.core.ChainBuilder>;
  doSwitch(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
  ): io.gatling.javaapi.core.condition.DoSwitch$On<io.gatling.javaapi.core.ChainBuilder>;
  doSwitchOrElse(
    arg0: string
  ): io.gatling.javaapi.core.condition.DoSwitchOrElse$On<io.gatling.javaapi.core.ChainBuilder>;
  doSwitchOrElse(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>
  ): io.gatling.javaapi.core.condition.DoSwitchOrElse$On<io.gatling.javaapi.core.ChainBuilder>;
  randomSwitch(): io.gatling.javaapi.core.condition.RandomSwitch$On<io.gatling.javaapi.core.ChainBuilder>;
  randomSwitchOrElse(): io.gatling.javaapi.core.condition.RandomSwitchOrElse$On<io.gatling.javaapi.core.ChainBuilder>;
  roundRobinSwitch(): io.gatling.javaapi.core.condition.RoundRobinSwitch$On<io.gatling.javaapi.core.ChainBuilder>;
  uniformRandomSwitch(): io.gatling.javaapi.core.condition.UniformRandomSwitch$On<io.gatling.javaapi.core.ChainBuilder>;
  exitBlockOnFail(): io.gatling.javaapi.core.error.Errors$ExitBlockOnFail<io.gatling.javaapi.core.ChainBuilder>;
  tryMax(arg0: int): io.gatling.javaapi.core.error.Errors$TryMax<io.gatling.javaapi.core.ChainBuilder>;
  tryMax(arg0: int, arg1: string): io.gatling.javaapi.core.error.Errors$TryMax<io.gatling.javaapi.core.ChainBuilder>;
  tryMax(arg0: string): io.gatling.javaapi.core.error.Errors$TryMax<io.gatling.javaapi.core.ChainBuilder>;
  tryMax(arg0: string, arg1: string): io.gatling.javaapi.core.error.Errors$TryMax<io.gatling.javaapi.core.ChainBuilder>;
  tryMax(
    arg0: Func<io.gatling.javaapi.core.Session, int | null>
  ): io.gatling.javaapi.core.error.Errors$TryMax<io.gatling.javaapi.core.ChainBuilder>;
  tryMax(
    arg0: Func<io.gatling.javaapi.core.Session, int | null>,
    arg1: string
  ): io.gatling.javaapi.core.error.Errors$TryMax<io.gatling.javaapi.core.ChainBuilder>;
  group(arg0: string): io.gatling.javaapi.core.group.Groups$On<io.gatling.javaapi.core.ChainBuilder>;
  group(
    arg0: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.core.group.Groups$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAs(arg0: string): io.gatling.javaapi.core.loop.AsLongAs$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAs(arg0: string, arg1: boolean): io.gatling.javaapi.core.loop.AsLongAs$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAs(arg0: string, arg1: string): io.gatling.javaapi.core.loop.AsLongAs$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAs(
    arg0: string,
    arg1: string,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.AsLongAs$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAs(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
  ): io.gatling.javaapi.core.loop.AsLongAs$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAs(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: boolean
  ): io.gatling.javaapi.core.loop.AsLongAs$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAs(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: string
  ): io.gatling.javaapi.core.loop.AsLongAs$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAs(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: string,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.AsLongAs$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: string
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: string,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: string,
    arg2: string
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: string,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: java.time.Duration
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: java.time.Duration,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: java.time.Duration,
    arg2: string
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: java.time.Duration,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg2: string
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: long
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: long,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: long,
    arg2: string
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: string,
    arg1: long,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: string
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: string,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: string,
    arg2: string
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: string,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: java.time.Duration
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: java.time.Duration,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: java.time.Duration,
    arg2: string
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: java.time.Duration,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg2: string
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: long
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: long,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: long,
    arg2: string
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  asLongAsDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: long,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.AsLongAsDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhile(arg0: string): io.gatling.javaapi.core.loop.DoWhile$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhile(arg0: string, arg1: string): io.gatling.javaapi.core.loop.DoWhile$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhile(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>
  ): io.gatling.javaapi.core.loop.DoWhile$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhile(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: string
  ): io.gatling.javaapi.core.loop.DoWhile$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: string
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: string,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: string,
    arg2: string
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: string,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: java.time.Duration
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: java.time.Duration,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: java.time.Duration,
    arg2: string
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: java.time.Duration,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg2: string
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: long
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: long,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: long,
    arg2: string
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: string,
    arg1: long,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: string
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: string,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: string,
    arg2: string
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: string,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: java.time.Duration
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: java.time.Duration,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: java.time.Duration,
    arg2: string
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: java.time.Duration,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg2: string
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: long
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: long,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: long,
    arg2: string
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  doWhileDuring(
    arg0: Func<io.gatling.javaapi.core.Session, boolean | null>,
    arg1: long,
    arg2: string,
    arg3: boolean
  ): io.gatling.javaapi.core.loop.DoWhileDuring$On<io.gatling.javaapi.core.ChainBuilder>;
  during(arg0: string): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(arg0: string, arg1: boolean): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(arg0: string, arg1: string): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(
    arg0: string,
    arg1: string,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(arg0: java.time.Duration): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(
    arg0: java.time.Duration,
    arg1: boolean
  ): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(
    arg0: java.time.Duration,
    arg1: string
  ): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(
    arg0: java.time.Duration,
    arg1: string,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(
    arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>
  ): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(
    arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg1: boolean
  ): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(
    arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg1: string
  ): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(
    arg0: Func<io.gatling.javaapi.core.Session, java.time.Duration>,
    arg1: string,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(arg0: long): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(arg0: long, arg1: boolean): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(arg0: long, arg1: string): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  during(
    arg0: long,
    arg1: string,
    arg2: boolean
  ): io.gatling.javaapi.core.loop.During$On<io.gatling.javaapi.core.ChainBuilder>;
  foreach(arg0: string, arg1: string): io.gatling.javaapi.core.loop.ForEach$On<io.gatling.javaapi.core.ChainBuilder>;
  foreach(
    arg0: string,
    arg1: string,
    arg2: string
  ): io.gatling.javaapi.core.loop.ForEach$On<io.gatling.javaapi.core.ChainBuilder>;
  foreach(
    arg0: java.util.List<any /*java.lang.Object*/>,
    arg1: string
  ): io.gatling.javaapi.core.loop.ForEach$On<io.gatling.javaapi.core.ChainBuilder>;
  foreach(
    arg0: java.util.List<any /*java.lang.Object*/>,
    arg1: string,
    arg2: string
  ): io.gatling.javaapi.core.loop.ForEach$On<io.gatling.javaapi.core.ChainBuilder>;
  foreach(
    arg0: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>,
    arg1: string
  ): io.gatling.javaapi.core.loop.ForEach$On<io.gatling.javaapi.core.ChainBuilder>;
  foreach(
    arg0: Func<io.gatling.javaapi.core.Session, java.util.List<any /*java.lang.Object*/>>,
    arg1: string,
    arg2: string
  ): io.gatling.javaapi.core.loop.ForEach$On<io.gatling.javaapi.core.ChainBuilder>;
  forever(): io.gatling.javaapi.core.loop.Forever$On<io.gatling.javaapi.core.ChainBuilder>;
  forever(arg0: string): io.gatling.javaapi.core.loop.Forever$On<io.gatling.javaapi.core.ChainBuilder>;
  repeat(arg0: int): io.gatling.javaapi.core.loop.Repeat$On<io.gatling.javaapi.core.ChainBuilder>;
  repeat(arg0: int, arg1: string): io.gatling.javaapi.core.loop.Repeat$On<io.gatling.javaapi.core.ChainBuilder>;
  repeat(arg0: string): io.gatling.javaapi.core.loop.Repeat$On<io.gatling.javaapi.core.ChainBuilder>;
  repeat(arg0: string, arg1: string): io.gatling.javaapi.core.loop.Repeat$On<io.gatling.javaapi.core.ChainBuilder>;
  repeat(
    arg0: Func<io.gatling.javaapi.core.Session, int | null>
  ): io.gatling.javaapi.core.loop.Repeat$On<io.gatling.javaapi.core.ChainBuilder>;
  repeat(
    arg0: Func<io.gatling.javaapi.core.Session, int | null>,
    arg1: string
  ): io.gatling.javaapi.core.loop.Repeat$On<io.gatling.javaapi.core.ChainBuilder>;
  registerJmesPathFunctions(...arg0: any /*io.gatling.jmespath.function.Function*/[]): void;
  registerPebbleExtensions(...arg0: any /*io.pebbletemplates.pebble.extension.Extension*/[]): void;
}

export const CoreDsl: CoreDslStatic = Java.type("io.gatling.javaapi.core.CoreDsl");

interface CounterBuilderStatic {
  readonly class: any;
  new (arg0: string): io.gatling.javaapi.core.CounterBuilder;
}

export const CounterBuilder: CounterBuilderStatic = Java.type("io.gatling.javaapi.core.CounterBuilder");

interface CredentialsStatic {
  readonly OMIT: io.gatling.javaapi.http.Credentials;
  readonly SAME_ORIGIN: io.gatling.javaapi.http.Credentials;
  readonly INCLUDE: io.gatling.javaapi.http.Credentials;

  readonly class: any;
  valueOf<T>(arg0: java.lang.Class<T>, arg1: string): T;
  valueOf(arg0: string): io.gatling.javaapi.http.Credentials;
  values(): io.gatling.javaapi.http.Credentials[];
}

export const Credentials: CredentialsStatic = Java.type("io.gatling.javaapi.http.Credentials");

interface Descriptors$DescriptorStatic {
  readonly class: any;
}

export const Descriptors$Descriptor: Descriptors$DescriptorStatic = Java.type(
  "com.google.protobuf.Descriptors$Descriptor"
);

interface DoIf$ThenStatic {
  readonly class: any;
}

export const DoIf$Then: DoIf$ThenStatic = Java.type("io.gatling.javaapi.core.condition.DoIf$Then");

interface DoIfEquals$ThenStatic {
  readonly class: any;
}

export const DoIfEquals$Then: DoIfEquals$ThenStatic = Java.type("io.gatling.javaapi.core.condition.DoIfEquals$Then");

interface DoIfEqualsOrElse$ThenStatic {
  readonly class: any;
}

export const DoIfEqualsOrElse$Then: DoIfEqualsOrElse$ThenStatic = Java.type(
  "io.gatling.javaapi.core.condition.DoIfEqualsOrElse$Then"
);

interface DoIfEqualsOrElseStatic {
  readonly class: any;
}

export const DoIfEqualsOrElse: DoIfEqualsOrElseStatic = Java.type("io.gatling.javaapi.core.condition.DoIfEqualsOrElse");

interface DoIfEqualsStatic {
  readonly class: any;
}

export const DoIfEquals: DoIfEqualsStatic = Java.type("io.gatling.javaapi.core.condition.DoIfEquals");

interface DoIfOrElse$OrElseStatic {
  readonly class: any;
}

export const DoIfOrElse$OrElse: DoIfOrElse$OrElseStatic = Java.type(
  "io.gatling.javaapi.core.condition.DoIfOrElse$OrElse"
);

interface DoIfOrElse$ThenStatic {
  readonly class: any;
}

export const DoIfOrElse$Then: DoIfOrElse$ThenStatic = Java.type("io.gatling.javaapi.core.condition.DoIfOrElse$Then");

interface DoIfOrElseStatic {
  readonly class: any;
}

export const DoIfOrElse: DoIfOrElseStatic = Java.type("io.gatling.javaapi.core.condition.DoIfOrElse");

interface DoIfStatic {
  readonly class: any;
}

export const DoIf: DoIfStatic = Java.type("io.gatling.javaapi.core.condition.DoIf");

interface DoSwitch$OnStatic {
  readonly class: any;
}

export const DoSwitch$On: DoSwitch$OnStatic = Java.type("io.gatling.javaapi.core.condition.DoSwitch$On");

interface DoSwitchOrElse$OnStatic {
  readonly class: any;
}

export const DoSwitchOrElse$On: DoSwitchOrElse$OnStatic = Java.type(
  "io.gatling.javaapi.core.condition.DoSwitchOrElse$On"
);

interface DoSwitchOrElse$OrElseStatic {
  readonly class: any;
}

export const DoSwitchOrElse$OrElse: DoSwitchOrElse$OrElseStatic = Java.type(
  "io.gatling.javaapi.core.condition.DoSwitchOrElse$OrElse"
);

interface DoSwitchOrElseStatic {
  readonly class: any;
}

export const DoSwitchOrElse: DoSwitchOrElseStatic = Java.type("io.gatling.javaapi.core.condition.DoSwitchOrElse");

interface DoSwitchStatic {
  readonly class: any;
}

export const DoSwitch: DoSwitchStatic = Java.type("io.gatling.javaapi.core.condition.DoSwitch");

interface DoWhile$OnStatic {
  readonly class: any;
}

export const DoWhile$On: DoWhile$OnStatic = Java.type("io.gatling.javaapi.core.loop.DoWhile$On");

interface DoWhileDuring$OnStatic {
  readonly class: any;
}

export const DoWhileDuring$On: DoWhileDuring$OnStatic = Java.type("io.gatling.javaapi.core.loop.DoWhileDuring$On");

interface DoWhileDuringStatic {
  readonly class: any;
}

export const DoWhileDuring: DoWhileDuringStatic = Java.type("io.gatling.javaapi.core.loop.DoWhileDuring");

interface DoWhileStatic {
  readonly class: any;
}

export const DoWhile: DoWhileStatic = Java.type("io.gatling.javaapi.core.loop.DoWhile");

interface DummyBuilderStatic {
  readonly class: any;
  new (arg0: any /*scala.Function1*/, arg1: any /*scala.Function1*/): io.gatling.javaapi.core.DummyBuilder;
}

export const DummyBuilder: DummyBuilderStatic = Java.type("io.gatling.javaapi.core.DummyBuilder");

interface DurationStatic {
  readonly class: any;
  readonly ZERO: java.time.Duration;
  between(arg0: any /*java.time.temporal.Temporal*/, arg1: any /*java.time.temporal.Temporal*/): java.time.Duration;
  from(arg0: any /*java.time.temporal.TemporalAmount*/): java.time.Duration;
  of(arg0: long, arg1: java.time.temporal.TemporalUnit): java.time.Duration;
  ofDays(arg0: long): java.time.Duration;
  ofHours(arg0: long): java.time.Duration;
  ofMillis(arg0: long): java.time.Duration;
  ofMinutes(arg0: long): java.time.Duration;
  ofNanos(arg0: long): java.time.Duration;
  ofSeconds(arg0: long): java.time.Duration;
  ofSeconds(arg0: long, arg1: long): java.time.Duration;
  parse(arg0: any /*java.lang.CharSequence*/): java.time.Duration;
}

export const Duration: DurationStatic = Java.type("java.time.Duration");

interface During$OnStatic {
  readonly class: any;
}

export const During$On: During$OnStatic = Java.type("io.gatling.javaapi.core.loop.During$On");

interface DuringStatic {
  readonly class: any;
}

export const During: DuringStatic = Java.type("io.gatling.javaapi.core.loop.During");

interface DynamicMessage$BuilderStatic {
  readonly class: any;
}

export const DynamicMessage$Builder: DynamicMessage$BuilderStatic = Java.type(
  "com.google.protobuf.DynamicMessage$Builder"
);

interface Errors$ExitBlockOnFailStatic {
  readonly class: any;
}

export const Errors$ExitBlockOnFail: Errors$ExitBlockOnFailStatic = Java.type(
  "io.gatling.javaapi.core.error.Errors$ExitBlockOnFail"
);

interface Errors$TryMaxStatic {
  readonly class: any;
}

export const Errors$TryMax: Errors$TryMaxStatic = Java.type("io.gatling.javaapi.core.error.Errors$TryMax");

interface ErrorsStatic {
  readonly class: any;
}

export const Errors: ErrorsStatic = Java.type("io.gatling.javaapi.core.error.Errors");

interface ExecsStatic {
  readonly class: any;
}

export const Execs: ExecsStatic = Java.type("io.gatling.javaapi.core.exec.Execs");

interface ExecutableStatic {
  readonly class: any;
}

export const Executable: ExecutableStatic = Java.type("io.gatling.javaapi.core.exec.Executable");

interface FeederBuilder$FileBasedStatic {
  readonly class: any;
}

export const FeederBuilder$FileBased: FeederBuilder$FileBasedStatic = Java.type(
  "io.gatling.javaapi.core.FeederBuilder$FileBased"
);

interface FeederBuilder$SeparatedValuesStatic {
  readonly class: any;
}

export const FeederBuilder$SeparatedValues: FeederBuilder$SeparatedValuesStatic = Java.type(
  "io.gatling.javaapi.core.FeederBuilder$SeparatedValues"
);

interface FeederBuilderStatic {
  readonly class: any;
}

export const FeederBuilder: FeederBuilderStatic = Java.type("io.gatling.javaapi.core.FeederBuilder");

interface FeedsStatic {
  readonly class: any;
}

export const Feeds: FeedsStatic = Java.type("io.gatling.javaapi.core.feed.Feeds");

interface Filter$AllowListStatic {
  readonly class: any;
  new (arg0: java.util.List<string>): io.gatling.javaapi.core.Filter$AllowList;
}

export const Filter$AllowList: Filter$AllowListStatic = Java.type("io.gatling.javaapi.core.Filter$AllowList");

interface Filter$DenyListStatic {
  readonly class: any;
  new (arg0: java.util.List<string>): io.gatling.javaapi.core.Filter$DenyList;
}

export const Filter$DenyList: Filter$DenyListStatic = Java.type("io.gatling.javaapi.core.Filter$DenyList");

interface FilterStatic {
  readonly class: any;
}

export const Filter: FilterStatic = Java.type("io.gatling.javaapi.core.Filter");

interface ForEach$OnStatic {
  readonly class: any;
}

export const ForEach$On: ForEach$OnStatic = Java.type("io.gatling.javaapi.core.loop.ForEach$On");

interface ForEachStatic {
  readonly class: any;
}

export const ForEach: ForEachStatic = Java.type("io.gatling.javaapi.core.loop.ForEach");

interface Forever$OnStatic {
  readonly class: any;
}

export const Forever$On: Forever$OnStatic = Java.type("io.gatling.javaapi.core.loop.Forever$On");

interface ForeverStatic {
  readonly class: any;
}

export const Forever: ForeverStatic = Java.type("io.gatling.javaapi.core.loop.Forever");

interface GetCookieStatic {
  readonly class: any;
}

export const GetCookie: GetCookieStatic = Java.type("io.gatling.javaapi.http.GetCookie");

interface GraphQlDocumentStatic {
  readonly class: any;
}

export const GraphQlDocument: GraphQlDocumentStatic = Java.type("io.gatling.javaapi.graphql.GraphQlDocument");

interface GraphQlDslStatic {
  readonly class: any;
  readonly graphql: io.gatling.javaapi.graphql.GraphQl;
  readonly graphqlWs: io.gatling.javaapi.graphql.GraphQlWs;
}

export const GraphQlDsl: GraphQlDslStatic = Java.type("io.gatling.javaapi.graphql.GraphQlDsl");

interface GraphQlDynamicRequestActionBuilderStatic {
  readonly class: any;
}

export const GraphQlDynamicRequestActionBuilder: GraphQlDynamicRequestActionBuilderStatic = Java.type(
  "io.gatling.javaapi.graphql.GraphQlDynamicRequestActionBuilder"
);

interface GraphQlJsonScopeStatic {
  readonly class: any;
}

export const GraphQlJsonScope: GraphQlJsonScopeStatic = Java.type("io.gatling.javaapi.graphql.GraphQlJsonScope");

interface GraphQlOperationNamingStatic {
  readonly class: any;
  new (arg0: io.gatling.javaapi.graphql.GraphQlOperationNaming): io.gatling.javaapi.graphql.GraphQlOperationNaming;
}

export const GraphQlOperationNaming: GraphQlOperationNamingStatic = Java.type(
  "io.gatling.javaapi.graphql.GraphQlOperationNaming"
);

interface GraphQlOperationTypeStatic {
  readonly QUERY: io.gatling.javaapi.graphql.GraphQlOperationType;
  readonly MUTATION: io.gatling.javaapi.graphql.GraphQlOperationType;
  readonly SUBSCRIPTION: io.gatling.javaapi.graphql.GraphQlOperationType;

  readonly class: any;
  valueOf<T>(arg0: java.lang.Class<T>, arg1: string): T;
  valueOf(arg0: string): io.gatling.javaapi.graphql.GraphQlOperationType;
  values(): io.gatling.javaapi.graphql.GraphQlOperationType[];
}

export const GraphQlOperationType: GraphQlOperationTypeStatic = Java.type(
  "io.gatling.javaapi.graphql.GraphQlOperationType"
);

interface GraphQlProtocolBuilderStatic {
  readonly class: any;
}

export const GraphQlProtocolBuilder: GraphQlProtocolBuilderStatic = Java.type(
  "io.gatling.javaapi.graphql.GraphQlProtocolBuilder"
);

interface GraphQlRequestActionBuilderBaseStatic {
  readonly class: any;
}

export const GraphQlRequestActionBuilderBase: GraphQlRequestActionBuilderBaseStatic = Java.type(
  "io.gatling.javaapi.graphql.GraphQlRequestActionBuilderBase"
);

interface GraphQlRequestActionBuilderStatic {
  readonly class: any;
}

export const GraphQlRequestActionBuilder: GraphQlRequestActionBuilderStatic = Java.type(
  "io.gatling.javaapi.graphql.GraphQlRequestActionBuilder"
);

interface GraphQlStatic {
  readonly class: any;
}

export const GraphQl: GraphQlStatic = Java.type("io.gatling.javaapi.graphql.GraphQl");

interface GraphQlWsConnectActionBuilderStatic {
  readonly class: any;
}

export const GraphQlWsConnectActionBuilder: GraphQlWsConnectActionBuilderStatic = Java.type(
  "io.gatling.javaapi.graphql.GraphQlWsConnectActionBuilder"
);

interface GraphQlWsNextCheckStatic {
  readonly class: any;
}

export const GraphQlWsNextCheck: GraphQlWsNextCheckStatic = Java.type("io.gatling.javaapi.graphql.GraphQlWsNextCheck");

interface GraphQlWsStatic {
  readonly class: any;
}

export const GraphQlWs: GraphQlWsStatic = Java.type("io.gatling.javaapi.graphql.GraphQlWs");

interface GraphQlWsSubscribeActionBuilder$AwaitStatic {
  readonly class: any;
}

export const GraphQlWsSubscribeActionBuilder$Await: GraphQlWsSubscribeActionBuilder$AwaitStatic = Java.type(
  "io.gatling.javaapi.graphql.GraphQlWsSubscribeActionBuilder$Await"
);

interface GraphQlWsSubscribeActionBuilderStatic {
  readonly class: any;
}

export const GraphQlWsSubscribeActionBuilder: GraphQlWsSubscribeActionBuilderStatic = Java.type(
  "io.gatling.javaapi.graphql.GraphQlWsSubscribeActionBuilder"
);

interface GraphQlWsUnsubscribeActionBuilderStatic {
  readonly class: any;
}

export const GraphQlWsUnsubscribeActionBuilder: GraphQlWsUnsubscribeActionBuilderStatic = Java.type(
  "io.gatling.javaapi.graphql.GraphQlWsUnsubscribeActionBuilder"
);

interface Groups$OnStatic {
  readonly class: any;
}

export const Groups$On: Groups$OnStatic = Java.type("io.gatling.javaapi.core.group.Groups$On");

interface GroupsStatic {
  readonly class: any;
}

export const Groups: GroupsStatic = Java.type("io.gatling.javaapi.core.group.Groups");

interface GrpcBidiStreamAwaitStreamEndActionBuilderStatic {
  readonly class: any;
}

export const GrpcBidiStreamAwaitStreamEndActionBuilder: GrpcBidiStreamAwaitStreamEndActionBuilderStatic = Java.type(
  "io.gatling.javaapi.grpc.GrpcBidiStreamAwaitStreamEndActionBuilder"
);

interface GrpcBidirectionalStreamingServiceBuilderStatic {
  readonly class: any;
}

export const GrpcBidirectionalStreamingServiceBuilder: GrpcBidirectionalStreamingServiceBuilderStatic = Java.type(
  "io.gatling.javaapi.grpc.GrpcBidirectionalStreamingServiceBuilder"
);

interface GrpcClientStreamAwaitStreamEndActionBuilderStatic {
  readonly class: any;
}

export const GrpcClientStreamAwaitStreamEndActionBuilder: GrpcClientStreamAwaitStreamEndActionBuilderStatic = Java.type(
  "io.gatling.javaapi.grpc.GrpcClientStreamAwaitStreamEndActionBuilder"
);

interface GrpcClientStreamingServiceBuilderStatic {
  readonly class: any;
}

export const GrpcClientStreamingServiceBuilder: GrpcClientStreamingServiceBuilderStatic = Java.type(
  "io.gatling.javaapi.grpc.GrpcClientStreamingServiceBuilder"
);

interface GrpcDsl$MessageResponseTimePolicyStatic {
  readonly FromStreamStart: io.gatling.javaapi.grpc.GrpcDsl$MessageResponseTimePolicy;
  readonly FromLastMessageSent: io.gatling.javaapi.grpc.GrpcDsl$MessageResponseTimePolicy;
  readonly FromLastMessageReceived: io.gatling.javaapi.grpc.GrpcDsl$MessageResponseTimePolicy;

  readonly class: any;
  valueOf<T>(arg0: java.lang.Class<T>, arg1: string): T;
  valueOf(arg0: string): io.gatling.javaapi.grpc.GrpcDsl$MessageResponseTimePolicy;
  values(): io.gatling.javaapi.grpc.GrpcDsl$MessageResponseTimePolicy[];
}

export const GrpcDsl$MessageResponseTimePolicy: GrpcDsl$MessageResponseTimePolicyStatic = Java.type(
  "io.gatling.javaapi.grpc.GrpcDsl$MessageResponseTimePolicy"
);

interface GrpcDslStatic {
  readonly class: any;
  // readonly grpc:io.gatling.javaapi.grpc.GrpcProtocolBuilder;
  response<X, X2>(arg0: Func<X, X2>): io.gatling.javaapi.core.CheckBuilder$Find<X2>;
  header<X>(arg0: io.grpc.Metadata$Key<X>): io.gatling.javaapi.core.CheckBuilder$MultipleFind<X>;
  trailer<X>(arg0: io.grpc.Metadata$Key<X>): io.gatling.javaapi.core.CheckBuilder$MultipleFind<X>;
  statusDescription(): io.gatling.javaapi.core.CheckBuilder$Find<string>;
  statusCause(): io.gatling.javaapi.core.CheckBuilder$Find<any /*java.lang.Throwable*/>;
  binaryHeader(arg0: string): io.gatling.javaapi.core.CheckBuilder$MultipleFind<bytearray>;
  binaryTrailer(arg0: string): io.gatling.javaapi.core.CheckBuilder$MultipleFind<bytearray>;
  asciiHeader(arg0: string): io.gatling.javaapi.core.CheckBuilder$MultipleFind<string>;
  asciiTrailer(arg0: string): io.gatling.javaapi.core.CheckBuilder$MultipleFind<string>;
  grpc(arg0: string): io.gatling.javaapi.grpc.Grpc;
  grpc(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.grpc.Grpc;
  statusCode(): any /*io.gatling.javaapi.grpc.GrpcStatusCodeCheckBuilder*/;
}

export const GrpcDsl: GrpcDslStatic = Java.type("io.gatling.javaapi.grpc.GrpcDsl");

interface GrpcHeaders$ValueStatic {
  readonly class: any;
}

export const GrpcHeaders$Value: GrpcHeaders$ValueStatic = Java.type("io.gatling.javaapi.grpc.GrpcHeaders$Value");

interface GrpcHeadersStatic {
  readonly class: any;
}

export const GrpcHeaders: GrpcHeadersStatic = Java.type("io.gatling.javaapi.grpc.GrpcHeaders");

interface GrpcProcessMessagesAndReconcileStatic {
  readonly class: any;
  new <RespT>(
    arg0: io.gatling.javaapi.grpc.GrpcProcessMessagesAndReconcile<RespT>
  ): io.gatling.javaapi.grpc.GrpcProcessMessagesAndReconcile<RespT>;
}

export const GrpcProcessMessagesAndReconcile: GrpcProcessMessagesAndReconcileStatic = Java.type(
  "io.gatling.javaapi.grpc.GrpcProcessMessagesAndReconcile"
);

interface GrpcProtocolBuilderStatic {
  readonly class: any;
}

export const GrpcProtocolBuilder: GrpcProtocolBuilderStatic = Java.type("io.gatling.javaapi.grpc.GrpcProtocolBuilder");

interface GrpcServerConfigurationBuilderStatic {
  readonly class: any;
}

export const GrpcServerConfigurationBuilder: GrpcServerConfigurationBuilderStatic = Java.type(
  "io.gatling.javaapi.grpc.GrpcServerConfigurationBuilder"
);

interface GrpcServerStreamAwaitStreamEndActionBuilderStatic {
  readonly class: any;
}

export const GrpcServerStreamAwaitStreamEndActionBuilder: GrpcServerStreamAwaitStreamEndActionBuilderStatic = Java.type(
  "io.gatling.javaapi.grpc.GrpcServerStreamAwaitStreamEndActionBuilder"
);

interface GrpcServerStreamStreamSendActionBuilderStatic {
  readonly class: any;
}

export const GrpcServerStreamStreamSendActionBuilder: GrpcServerStreamStreamSendActionBuilderStatic = Java.type(
  "io.gatling.javaapi.grpc.GrpcServerStreamStreamSendActionBuilder"
);

interface GrpcServerStreamingServiceBuilderStatic {
  readonly class: any;
}

export const GrpcServerStreamingServiceBuilder: GrpcServerStreamingServiceBuilderStatic = Java.type(
  "io.gatling.javaapi.grpc.GrpcServerStreamingServiceBuilder"
);

interface GrpcStatic {
  readonly class: any;
}

export const Grpc: GrpcStatic = Java.type("io.gatling.javaapi.grpc.Grpc");

interface GrpcUnaryActionBuilderStatic {
  readonly class: any;
}

export const GrpcUnaryActionBuilder: GrpcUnaryActionBuilderStatic = Java.type(
  "io.gatling.javaapi.grpc.GrpcUnaryActionBuilder"
);

interface GrpcUnaryServiceBuilderStatic {
  readonly class: any;
}

export const GrpcUnaryServiceBuilder: GrpcUnaryServiceBuilderStatic = Java.type(
  "io.gatling.javaapi.grpc.GrpcUnaryServiceBuilder"
);

interface GrpcUntypedConditionStatic {
  readonly class: any;
}

export const GrpcUntypedCondition: GrpcUntypedConditionStatic = Java.type(
  "io.gatling.javaapi.grpc.GrpcUntypedCondition"
);

interface HttpDslStatic {
  readonly class: any;
  // readonly http:io.gatling.javaapi.http.HttpProtocolBuilder;
  // readonly sse:io.gatling.javaapi.http.Sse$Prefix;
  // readonly ws:io.gatling.javaapi.http.Ws$Prefix;
  addCookie(arg0: io.gatling.javaapi.http.AddCookie): io.gatling.javaapi.core.ActionBuilder;
  flushCookieJar(): io.gatling.javaapi.core.ActionBuilder;
  flushHttpCache(): io.gatling.javaapi.core.ActionBuilder;
  flushSessionCookies(): io.gatling.javaapi.core.ActionBuilder;
  getCookieValue(arg0: io.gatling.javaapi.http.GetCookie): io.gatling.javaapi.core.ActionBuilder;
  httpConcurrentRequests(
    arg0: io.gatling.javaapi.http.HttpRequestActionBuilder,
    ...arg1: io.gatling.javaapi.http.HttpRequestActionBuilder[]
  ): io.gatling.javaapi.core.ActionBuilder;
  httpConcurrentRequests(
    arg0: java.util.List<io.gatling.javaapi.http.HttpRequestActionBuilder>
  ): io.gatling.javaapi.core.ActionBuilder;
  currentLocationRegex(arg0: string): io.gatling.javaapi.core.CheckBuilder$CaptureGroupCheckBuilder;
  headerRegex(
    arg0: any /*java.lang.CharSequence*/,
    arg1: string
  ): io.gatling.javaapi.core.CheckBuilder$CaptureGroupCheckBuilder;
  headerRegex(
    arg0: any /*java.lang.CharSequence*/,
    arg1: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.core.CheckBuilder$CaptureGroupCheckBuilder;
  headerRegex(arg0: string, arg1: string): io.gatling.javaapi.core.CheckBuilder$CaptureGroupCheckBuilder;
  headerRegex(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.core.CheckBuilder$CaptureGroupCheckBuilder;
  headerRegex(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.CharSequence*/>,
    arg1: string
  ): io.gatling.javaapi.core.CheckBuilder$CaptureGroupCheckBuilder;
  headerRegex(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.CharSequence*/>,
    arg1: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.core.CheckBuilder$CaptureGroupCheckBuilder;
  rawHeadersRegex(arg0: string): io.gatling.javaapi.core.CheckBuilder$CaptureGroupCheckBuilder;
  rawHeadersRegex(
    arg0: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.core.CheckBuilder$CaptureGroupCheckBuilder;
  status(): io.gatling.javaapi.core.CheckBuilder$Find<int | null>;
  currentLocation(): io.gatling.javaapi.core.CheckBuilder$Find<string>;
  header(arg0: any /*java.lang.CharSequence*/): io.gatling.javaapi.core.CheckBuilder$MultipleFind<string>;
  header(arg0: string): io.gatling.javaapi.core.CheckBuilder$MultipleFind<string>;
  header(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.CharSequence*/>
  ): io.gatling.javaapi.core.CheckBuilder$MultipleFind<string>;
  sitemap(arg0: string): io.gatling.javaapi.core.FeederBuilder$FileBased<string>;
  Cookie(arg0: string, arg1: string): io.gatling.javaapi.http.AddCookie;
  Cookie(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.http.AddCookie;
  Cookie(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): io.gatling.javaapi.http.AddCookie;
  Cookie(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.http.AddCookie;
  ByteArrayBodyPart(arg0: string, arg1: bytearray): io.gatling.javaapi.http.BodyPart;
  ByteArrayBodyPart(arg0: string, arg1: string): io.gatling.javaapi.http.BodyPart;
  ByteArrayBodyPart(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, bytearray>
  ): io.gatling.javaapi.http.BodyPart;
  ByteArrayBodyPart(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: bytearray
  ): io.gatling.javaapi.http.BodyPart;
  ByteArrayBodyPart(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: string
  ): io.gatling.javaapi.http.BodyPart;
  ByteArrayBodyPart(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: Func<io.gatling.javaapi.core.Session, bytearray>
  ): io.gatling.javaapi.http.BodyPart;
  ElFileBodyPart(arg0: string): io.gatling.javaapi.http.BodyPart;
  ElFileBodyPart(arg0: string, arg1: string): io.gatling.javaapi.http.BodyPart;
  ElFileBodyPart(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.http.BodyPart;
  ElFileBodyPart(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.http.BodyPart;
  ElFileBodyPart(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): io.gatling.javaapi.http.BodyPart;
  ElFileBodyPart(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.http.BodyPart;
  PebbleFileBodyPart(arg0: string): io.gatling.javaapi.http.BodyPart;
  PebbleFileBodyPart(arg0: string, arg1: string): io.gatling.javaapi.http.BodyPart;
  PebbleFileBodyPart(
    arg0: string,
    arg1: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.http.BodyPart;
  PebbleFileBodyPart(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.http.BodyPart;
  PebbleFileBodyPart(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: string
  ): io.gatling.javaapi.http.BodyPart;
  PebbleFileBodyPart(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.http.BodyPart;
  PebbleStringBodyPart(arg0: string): io.gatling.javaapi.http.BodyPart;
  PebbleStringBodyPart(arg0: string, arg1: string): io.gatling.javaapi.http.BodyPart;
  PebbleStringBodyPart(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: string
  ): io.gatling.javaapi.http.BodyPart;
  RawFileBodyPart(arg0: string): io.gatling.javaapi.http.BodyPart;
  RawFileBodyPart(arg0: string, arg1: string): io.gatling.javaapi.http.BodyPart;
  RawFileBodyPart(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.http.BodyPart;
  RawFileBodyPart(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.http.BodyPart;
  RawFileBodyPart(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): io.gatling.javaapi.http.BodyPart;
  RawFileBodyPart(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.http.BodyPart;
  StringBodyPart(arg0: string): io.gatling.javaapi.http.BodyPart;
  StringBodyPart(arg0: string, arg1: string): io.gatling.javaapi.http.BodyPart;
  StringBodyPart(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.http.BodyPart;
  StringBodyPart(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.http.BodyPart;
  StringBodyPart(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): io.gatling.javaapi.http.BodyPart;
  StringBodyPart(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.http.BodyPart;
  CookieKey(arg0: string): io.gatling.javaapi.http.GetCookie;
  CookieKey(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.http.GetCookie;
  http(arg0: string): io.gatling.javaapi.http.Http;
  http(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.http.Http;
  poll(): io.gatling.javaapi.http.Polling;
  Proxy(arg0: string, arg1: int): io.gatling.javaapi.http.Proxy;
  sse(arg0: string): io.gatling.javaapi.http.Sse;
  sse(arg0: string, arg1: string): io.gatling.javaapi.http.Sse;
  sse(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.http.Sse;
  sse(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.http.Sse;
  sse(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): io.gatling.javaapi.http.Sse;
  sse(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.http.Sse;
  ws(arg0: string): io.gatling.javaapi.http.Ws;
  ws(arg0: string, arg1: string): io.gatling.javaapi.http.Ws;
  ws(arg0: string, arg1: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.http.Ws;
  ws(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.http.Ws;
  ws(arg0: Func<io.gatling.javaapi.core.Session, string>, arg1: string): io.gatling.javaapi.http.Ws;
  ws(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.http.Ws;
  currentLocationRegex(
    arg0: Func<io.gatling.javaapi.core.Session, string>
  ): any /*io.gatling.javaapi.http.internal.HttpCheckBuilder$CurrentLocationRegex*/;
}

export const HttpDsl: HttpDslStatic = Java.type("io.gatling.javaapi.http.HttpDsl");

interface HttpHeadersStatic {
  readonly class: any;
  readonly EMPTY_HEADERS: io.netty.handler.codec.http.HttpHeaders;
  equalsIgnoreCase(arg0: any /*java.lang.CharSequence*/, arg1: any /*java.lang.CharSequence*/): boolean;
  is100ContinueExpected(arg0: any /*io.netty.handler.codec.http.HttpMessage*/): boolean;
  isContentLengthSet(arg0: any /*io.netty.handler.codec.http.HttpMessage*/): boolean;
  isKeepAlive(arg0: any /*io.netty.handler.codec.http.HttpMessage*/): boolean;
  isTransferEncodingChunked(arg0: any /*io.netty.handler.codec.http.HttpMessage*/): boolean;
  getIntHeader(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: any /*java.lang.CharSequence*/): int;
  getIntHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: any /*java.lang.CharSequence*/,
    arg2: int
  ): int;
  getIntHeader(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: string): int;
  getIntHeader(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: string, arg2: int): int;
  newEntity(arg0: string): any /*java.lang.CharSequence*/;
  getHeader(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: any /*java.lang.CharSequence*/): string;
  getHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: any /*java.lang.CharSequence*/,
    arg2: string
  ): string;
  getHeader(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: string): string;
  getHeader(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: string, arg2: string): string;
  getHost(arg0: any /*io.netty.handler.codec.http.HttpMessage*/): string;
  getHost(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: string): string;
  getDate(arg0: any /*io.netty.handler.codec.http.HttpMessage*/): any /*java.util.Date*/;
  getDate(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: any /*java.util.Date*/): any /*java.util.Date*/;
  getDateHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: any /*java.lang.CharSequence*/
  ): any /*java.util.Date*/;
  getDateHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: any /*java.lang.CharSequence*/,
    arg2: any /*java.util.Date*/
  ): any /*java.util.Date*/;
  getDateHeader(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: string): any /*java.util.Date*/;
  getDateHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: string,
    arg2: any /*java.util.Date*/
  ): any /*java.util.Date*/;
  getContentLength(arg0: any /*io.netty.handler.codec.http.HttpMessage*/): long;
  getContentLength(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: long): long;
  addDateHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: any /*java.lang.CharSequence*/,
    arg2: any /*java.util.Date*/
  ): void;
  addDateHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: string,
    arg2: any /*java.util.Date*/
  ): void;
  addHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: any /*java.lang.CharSequence*/,
    arg2: any /*java.lang.Object*/
  ): void;
  addHeader(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: string, arg2: any /*java.lang.Object*/): void;
  addIntHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: any /*java.lang.CharSequence*/,
    arg2: int
  ): void;
  addIntHeader(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: string, arg2: int): void;
  clearHeaders(arg0: any /*io.netty.handler.codec.http.HttpMessage*/): void;
  encodeAscii(arg0: any /*java.lang.CharSequence*/, arg1: any /*io.netty.buffer.ByteBuf*/): void;
  removeHeader(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: any /*java.lang.CharSequence*/): void;
  removeHeader(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: string): void;
  removeTransferEncodingChunked(arg0: any /*io.netty.handler.codec.http.HttpMessage*/): void;
  set100ContinueExpected(arg0: any /*io.netty.handler.codec.http.HttpMessage*/): void;
  set100ContinueExpected(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: boolean): void;
  setContentLength(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: long): void;
  setDate(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: any /*java.util.Date*/): void;
  setDateHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: any /*java.lang.CharSequence*/,
    arg2: java.lang.Iterable<any /*java.util.Date*/>
  ): void;
  setDateHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: any /*java.lang.CharSequence*/,
    arg2: any /*java.util.Date*/
  ): void;
  setDateHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: string,
    arg2: java.lang.Iterable<any /*java.util.Date*/>
  ): void;
  setDateHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: string,
    arg2: any /*java.util.Date*/
  ): void;
  setHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: any /*java.lang.CharSequence*/,
    arg2: java.lang.Iterable<any /*java.lang.Object*/>
  ): void;
  setHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: any /*java.lang.CharSequence*/,
    arg2: any /*java.lang.Object*/
  ): void;
  setHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: string,
    arg2: java.lang.Iterable<any /*java.lang.Object*/>
  ): void;
  setHeader(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: string, arg2: any /*java.lang.Object*/): void;
  setHost(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: any /*java.lang.CharSequence*/): void;
  setHost(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: string): void;
  setIntHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: any /*java.lang.CharSequence*/,
    arg2: int
  ): void;
  setIntHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: any /*java.lang.CharSequence*/,
    arg2: java.lang.Iterable<int | null>
  ): void;
  setIntHeader(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: string, arg2: int): void;
  setIntHeader(
    arg0: any /*io.netty.handler.codec.http.HttpMessage*/,
    arg1: string,
    arg2: java.lang.Iterable<int | null>
  ): void;
  setKeepAlive(arg0: any /*io.netty.handler.codec.http.HttpMessage*/, arg1: boolean): void;
  setTransferEncodingChunked(arg0: any /*io.netty.handler.codec.http.HttpMessage*/): void;
}

export const HttpHeaders: HttpHeadersStatic = Java.type("io.netty.handler.codec.http.HttpHeaders");

interface HttpProtocolBuilder$TypedConditionStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.javaapi.http.internal.ScalaHttpProtocolBuilderConditions$Typed*/
  ): io.gatling.javaapi.http.HttpProtocolBuilder$TypedCondition;
}

export const HttpProtocolBuilder$TypedCondition: HttpProtocolBuilder$TypedConditionStatic = Java.type(
  "io.gatling.javaapi.http.HttpProtocolBuilder$TypedCondition"
);

interface HttpProtocolBuilder$UntypedConditionStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.javaapi.http.internal.ScalaHttpProtocolBuilderConditions$Untyped*/
  ): io.gatling.javaapi.http.HttpProtocolBuilder$UntypedCondition;
}

export const HttpProtocolBuilder$UntypedCondition: HttpProtocolBuilder$UntypedConditionStatic = Java.type(
  "io.gatling.javaapi.http.HttpProtocolBuilder$UntypedCondition"
);

interface HttpProtocolBuilderStatic {
  readonly class: any;
  new (arg0: any /*io.gatling.http.protocol.HttpProtocolBuilder*/): io.gatling.javaapi.http.HttpProtocolBuilder;
}

export const HttpProtocolBuilder: HttpProtocolBuilderStatic = Java.type("io.gatling.javaapi.http.HttpProtocolBuilder");

interface HttpRequestActionBuilderStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.http.request.builder.HttpRequestBuilder*/
  ): io.gatling.javaapi.http.HttpRequestActionBuilder;
}

export const HttpRequestActionBuilder: HttpRequestActionBuilderStatic = Java.type(
  "io.gatling.javaapi.http.HttpRequestActionBuilder"
);

interface HttpResponseStatusStatic {
  readonly class: any;
  readonly ACCEPTED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly BAD_GATEWAY: io.netty.handler.codec.http.HttpResponseStatus;
  readonly BAD_REQUEST: io.netty.handler.codec.http.HttpResponseStatus;
  readonly CONFLICT: io.netty.handler.codec.http.HttpResponseStatus;
  readonly CONTINUE: io.netty.handler.codec.http.HttpResponseStatus;
  readonly CREATED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly EARLY_HINTS: io.netty.handler.codec.http.HttpResponseStatus;
  readonly EXPECTATION_FAILED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly FAILED_DEPENDENCY: io.netty.handler.codec.http.HttpResponseStatus;
  readonly FORBIDDEN: io.netty.handler.codec.http.HttpResponseStatus;
  readonly FOUND: io.netty.handler.codec.http.HttpResponseStatus;
  readonly GATEWAY_TIMEOUT: io.netty.handler.codec.http.HttpResponseStatus;
  readonly GONE: io.netty.handler.codec.http.HttpResponseStatus;
  readonly HTTP_VERSION_NOT_SUPPORTED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly INSUFFICIENT_STORAGE: io.netty.handler.codec.http.HttpResponseStatus;
  readonly INTERNAL_SERVER_ERROR: io.netty.handler.codec.http.HttpResponseStatus;
  readonly LENGTH_REQUIRED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly LOCKED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly METHOD_NOT_ALLOWED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly MISDIRECTED_REQUEST: io.netty.handler.codec.http.HttpResponseStatus;
  readonly MOVED_PERMANENTLY: io.netty.handler.codec.http.HttpResponseStatus;
  readonly MULTIPLE_CHOICES: io.netty.handler.codec.http.HttpResponseStatus;
  readonly MULTI_STATUS: io.netty.handler.codec.http.HttpResponseStatus;
  readonly NETWORK_AUTHENTICATION_REQUIRED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly NON_AUTHORITATIVE_INFORMATION: io.netty.handler.codec.http.HttpResponseStatus;
  readonly NOT_ACCEPTABLE: io.netty.handler.codec.http.HttpResponseStatus;
  readonly NOT_EXTENDED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly NOT_FOUND: io.netty.handler.codec.http.HttpResponseStatus;
  readonly NOT_IMPLEMENTED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly NOT_MODIFIED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly NO_CONTENT: io.netty.handler.codec.http.HttpResponseStatus;
  readonly OK: io.netty.handler.codec.http.HttpResponseStatus;
  readonly PARTIAL_CONTENT: io.netty.handler.codec.http.HttpResponseStatus;
  readonly PAYMENT_REQUIRED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly PERMANENT_REDIRECT: io.netty.handler.codec.http.HttpResponseStatus;
  readonly PRECONDITION_FAILED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly PRECONDITION_REQUIRED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly PROCESSING: io.netty.handler.codec.http.HttpResponseStatus;
  readonly PROXY_AUTHENTICATION_REQUIRED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly REQUESTED_RANGE_NOT_SATISFIABLE: io.netty.handler.codec.http.HttpResponseStatus;
  readonly REQUEST_ENTITY_TOO_LARGE: io.netty.handler.codec.http.HttpResponseStatus;
  readonly REQUEST_HEADER_FIELDS_TOO_LARGE: io.netty.handler.codec.http.HttpResponseStatus;
  readonly REQUEST_TIMEOUT: io.netty.handler.codec.http.HttpResponseStatus;
  readonly REQUEST_URI_TOO_LONG: io.netty.handler.codec.http.HttpResponseStatus;
  readonly RESET_CONTENT: io.netty.handler.codec.http.HttpResponseStatus;
  readonly SEE_OTHER: io.netty.handler.codec.http.HttpResponseStatus;
  readonly SERVICE_UNAVAILABLE: io.netty.handler.codec.http.HttpResponseStatus;
  readonly SWITCHING_PROTOCOLS: io.netty.handler.codec.http.HttpResponseStatus;
  readonly TEMPORARY_REDIRECT: io.netty.handler.codec.http.HttpResponseStatus;
  readonly TOO_MANY_REQUESTS: io.netty.handler.codec.http.HttpResponseStatus;
  readonly UNAUTHORIZED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly UNORDERED_COLLECTION: io.netty.handler.codec.http.HttpResponseStatus;
  readonly UNPROCESSABLE_ENTITY: io.netty.handler.codec.http.HttpResponseStatus;
  readonly UNSUPPORTED_MEDIA_TYPE: io.netty.handler.codec.http.HttpResponseStatus;
  readonly UPGRADE_REQUIRED: io.netty.handler.codec.http.HttpResponseStatus;
  readonly USE_PROXY: io.netty.handler.codec.http.HttpResponseStatus;
  readonly VARIANT_ALSO_NEGOTIATES: io.netty.handler.codec.http.HttpResponseStatus;
  new (arg0: int, arg1: string): io.netty.handler.codec.http.HttpResponseStatus;
  parseLine(arg0: any /*io.netty.util.AsciiString*/): io.netty.handler.codec.http.HttpResponseStatus;
  parseLine(arg0: any /*java.lang.CharSequence*/): io.netty.handler.codec.http.HttpResponseStatus;
  parseLine(arg0: string): io.netty.handler.codec.http.HttpResponseStatus;
  valueOf(arg0: int): io.netty.handler.codec.http.HttpResponseStatus;
  valueOf(arg0: int, arg1: string): io.netty.handler.codec.http.HttpResponseStatus;
}

export const HttpResponseStatus: HttpResponseStatusStatic = Java.type("io.netty.handler.codec.http.HttpResponseStatus");

interface HttpStatic {
  readonly class: any;
}

export const Http: HttpStatic = Java.type("io.gatling.javaapi.http.Http");

interface IterableStatic {
  readonly class: any;
  new <T>(arg0: java.lang.Iterable<T>): java.lang.Iterable<T>;
}

export const Iterable: IterableStatic = Java.type("java.lang.Iterable");

interface JdbcBeginActionBuilderStatic {
  readonly class: any;
}

export const JdbcBeginActionBuilder: JdbcBeginActionBuilderStatic = Java.type(
  "io.gatling.javaapi.jdbc.JdbcBeginActionBuilder"
);

interface JdbcCallableStatementActionBuilderStatic {
  readonly class: any;
}

export const JdbcCallableStatementActionBuilder: JdbcCallableStatementActionBuilderStatic = Java.type(
  "io.gatling.javaapi.jdbc.JdbcCallableStatementActionBuilder"
);

interface JdbcDslStatic {
  readonly class: any;
  // readonly jdbc:io.gatling.javaapi.jdbc.JdbcProtocolBuilder$Base;
  rowCount(): io.gatling.javaapi.core.CheckBuilder$Find<int | null>;
  outValue(arg0: int): io.gatling.javaapi.core.CheckBuilder$Find<any /*java.lang.Object*/>;
  rows(): io.gatling.javaapi.core.CheckBuilder$Find<java.util.List<java.util.Map<string, any /*java.lang.Object*/>>>;
  updateCount(): io.gatling.javaapi.core.CheckBuilder$MultipleFind<int | null>;
  column(arg0: int): io.gatling.javaapi.core.CheckBuilder$MultipleFind<any /*java.lang.Object*/>;
  column(arg0: string): io.gatling.javaapi.core.CheckBuilder$MultipleFind<any /*java.lang.Object*/>;
  column(
    arg0: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.core.CheckBuilder$MultipleFind<any /*java.lang.Object*/>;
  generatedKey(): io.gatling.javaapi.core.CheckBuilder$MultipleFind<any /*java.lang.Object*/>;
  generatedKey(arg0: int): io.gatling.javaapi.core.CheckBuilder$MultipleFind<any /*java.lang.Object*/>;
  generatedKey(arg0: string): io.gatling.javaapi.core.CheckBuilder$MultipleFind<any /*java.lang.Object*/>;
  generatedKey(
    arg0: Func<io.gatling.javaapi.core.Session, string>
  ): io.gatling.javaapi.core.CheckBuilder$MultipleFind<any /*java.lang.Object*/>;
  jdbcFeeder(
    arg0: string,
    arg1: string,
    arg2: string,
    arg3: string
  ): io.gatling.javaapi.core.FeederBuilder<any /*java.lang.Object*/>;
  jdbc(arg0: string): io.gatling.javaapi.jdbc.Jdbc;
  jdbc(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.jdbc.Jdbc;
  inOutParam(arg0: any /*java.lang.Object*/, arg1: any /*java.sql.JDBCType*/): io.gatling.javaapi.jdbc.JdbcParam;
  inOutParam(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>,
    arg1: any /*java.sql.JDBCType*/
  ): io.gatling.javaapi.jdbc.JdbcParam;
  outParam(arg0: any /*java.sql.JDBCType*/): io.gatling.javaapi.jdbc.JdbcParam;
  param(arg0: any /*java.lang.Object*/, arg1: any /*java.sql.JDBCType*/): io.gatling.javaapi.jdbc.JdbcParam;
  param(arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>): io.gatling.javaapi.jdbc.JdbcParam;
  param(
    arg0: Func<io.gatling.javaapi.core.Session, any /*java.lang.Object*/>,
    arg1: any /*java.sql.JDBCType*/
  ): io.gatling.javaapi.jdbc.JdbcParam;
}

export const JdbcDsl: JdbcDslStatic = Java.type("io.gatling.javaapi.jdbc.JdbcDsl");

interface JdbcParamStatic {
  readonly class: any;
}

export const JdbcParam: JdbcParamStatic = Java.type("io.gatling.javaapi.jdbc.JdbcParam");

interface JdbcPreparedStatementActionBuilderStatic {
  readonly class: any;
}

export const JdbcPreparedStatementActionBuilder: JdbcPreparedStatementActionBuilderStatic = Java.type(
  "io.gatling.javaapi.jdbc.JdbcPreparedStatementActionBuilder"
);

interface JdbcProtocolBuilder$BaseStatic {
  readonly class: any;
  readonly INSTANCE: io.gatling.javaapi.jdbc.JdbcProtocolBuilder$Base;
}

export const JdbcProtocolBuilder$Base: JdbcProtocolBuilder$BaseStatic = Java.type(
  "io.gatling.javaapi.jdbc.JdbcProtocolBuilder$Base"
);

interface JdbcProtocolBuilderStatic {
  readonly class: any;
}

export const JdbcProtocolBuilder: JdbcProtocolBuilderStatic = Java.type("io.gatling.javaapi.jdbc.JdbcProtocolBuilder");

interface JdbcRequestActionBuilder$UntypedConditionStatic {
  readonly class: any;
}

export const JdbcRequestActionBuilder$UntypedCondition: JdbcRequestActionBuilder$UntypedConditionStatic = Java.type(
  "io.gatling.javaapi.jdbc.JdbcRequestActionBuilder$UntypedCondition"
);

interface JdbcRequestActionBuilderStatic {
  readonly class: any;
}

export const JdbcRequestActionBuilder: JdbcRequestActionBuilderStatic = Java.type(
  "io.gatling.javaapi.jdbc.JdbcRequestActionBuilder"
);

interface JdbcStatementActionBuilderStatic {
  readonly class: any;
}

export const JdbcStatementActionBuilder: JdbcStatementActionBuilderStatic = Java.type(
  "io.gatling.javaapi.jdbc.JdbcStatementActionBuilder"
);

interface JdbcStatic {
  readonly class: any;
}

export const Jdbc: JdbcStatic = Java.type("io.gatling.javaapi.jdbc.Jdbc");

interface JdbcTransactionActionBuilderStatic {
  readonly class: any;
}

export const JdbcTransactionActionBuilder: JdbcTransactionActionBuilderStatic = Java.type(
  "io.gatling.javaapi.jdbc.JdbcTransactionActionBuilder"
);

interface JmsCheckBuilder$JmsPropertyOfTypeFind$DefaultStatic {
  readonly class: any;
  new <T>(
    arg0: any /*io.gatling.core.check.CheckBuilder$Find*/,
    arg1: any /*io.gatling.javaapi.core.CheckBuilder$CheckType*/
  ): io.gatling.javaapi.jms.JmsCheckBuilder$JmsPropertyOfTypeFind$Default<T>;
}

export const JmsCheckBuilder$JmsPropertyOfTypeFind$Default: JmsCheckBuilder$JmsPropertyOfTypeFind$DefaultStatic =
  Java.type("io.gatling.javaapi.jms.JmsCheckBuilder$JmsPropertyOfTypeFind$Default");

interface JmsCheckBuilder$JmsPropertyOfTypeFindStatic {
  readonly class: any;
}

export const JmsCheckBuilder$JmsPropertyOfTypeFind: JmsCheckBuilder$JmsPropertyOfTypeFindStatic = Java.type(
  "io.gatling.javaapi.jms.JmsCheckBuilder$JmsPropertyOfTypeFind"
);

interface JmsCheckBuilder$JmsPropertyStatic {
  readonly class: any;
  new (arg0: any /*io.gatling.core.check.CheckBuilder$Find*/): io.gatling.javaapi.jms.JmsCheckBuilder$JmsProperty;
}

export const JmsCheckBuilder$JmsProperty: JmsCheckBuilder$JmsPropertyStatic = Java.type(
  "io.gatling.javaapi.jms.JmsCheckBuilder$JmsProperty"
);

interface JmsCheckBuilderStatic {
  readonly class: any;
}

export const JmsCheckBuilder: JmsCheckBuilderStatic = Java.type("io.gatling.javaapi.jms.JmsCheckBuilder");

interface JmsDestinationStatic {
  readonly class: any;
  readonly TemporaryQueue: io.gatling.javaapi.jms.JmsDestination;
  readonly TemporaryTopic: io.gatling.javaapi.jms.JmsDestination;
}

export const JmsDestination: JmsDestinationStatic = Java.type("io.gatling.javaapi.jms.JmsDestination");

interface JmsDslStatic {
  readonly class: any;
  // readonly jms:io.gatling.javaapi.jms.JmsProtocolBuilder$Base;
  jmsJndiConnectionFactory: io.gatling.javaapi.jms.JmsJndiConnectionFactoryBuilder$Base;
  simpleCheck(arg0: Func<any /*jakarta.jms.Message*/, boolean | null>): io.gatling.javaapi.core.CheckBuilder;
  jms(arg0: string): io.gatling.javaapi.jms.Jms;
  jms(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.jms.Jms;
  jmsProperty(arg0: string): io.gatling.javaapi.jms.JmsCheckBuilder$JmsPropertyOfTypeFind;
  queue(arg0: string): io.gatling.javaapi.jms.JmsDestination;
  queue(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.jms.JmsDestination;
  topic(arg0: string): io.gatling.javaapi.jms.JmsDestination;
  topic(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.jms.JmsDestination;
}

export const JmsDsl: JmsDslStatic = Java.type("io.gatling.javaapi.jms.JmsDsl");

interface JmsJndiConnectionFactoryBuilder$BaseStatic {
  readonly class: any;
  readonly INSTANCE: io.gatling.javaapi.jms.JmsJndiConnectionFactoryBuilder$Base;
}

export const JmsJndiConnectionFactoryBuilder$Base: JmsJndiConnectionFactoryBuilder$BaseStatic = Java.type(
  "io.gatling.javaapi.jms.JmsJndiConnectionFactoryBuilder$Base"
);

interface JmsJndiConnectionFactoryBuilder$ContextFactoryStatic {
  readonly class: any;
}

export const JmsJndiConnectionFactoryBuilder$ContextFactory: JmsJndiConnectionFactoryBuilder$ContextFactoryStatic =
  Java.type("io.gatling.javaapi.jms.JmsJndiConnectionFactoryBuilder$ContextFactory");

interface JmsJndiConnectionFactoryBuilder$UrlStatic {
  readonly class: any;
}

export const JmsJndiConnectionFactoryBuilder$Url: JmsJndiConnectionFactoryBuilder$UrlStatic = Java.type(
  "io.gatling.javaapi.jms.JmsJndiConnectionFactoryBuilder$Url"
);

interface JmsJndiConnectionFactoryBuilderStatic {
  readonly class: any;
}

export const JmsJndiConnectionFactoryBuilder: JmsJndiConnectionFactoryBuilderStatic = Java.type(
  "io.gatling.javaapi.jms.JmsJndiConnectionFactoryBuilder"
);

interface JmsMessageMatcherStatic {
  readonly class: any;
}

export const JmsMessageMatcher: JmsMessageMatcherStatic = Java.type("io.gatling.javaapi.jms.JmsMessageMatcher");

interface JmsProtocolBuilder$BaseStatic {
  readonly class: any;
  readonly INSTANCE: io.gatling.javaapi.jms.JmsProtocolBuilder$Base;
}

export const JmsProtocolBuilder$Base: JmsProtocolBuilder$BaseStatic = Java.type(
  "io.gatling.javaapi.jms.JmsProtocolBuilder$Base"
);

interface JmsProtocolBuilderStatic {
  readonly class: any;
  new (arg0: any /*io.gatling.jms.protocol.JmsProtocolBuilder*/): io.gatling.javaapi.jms.JmsProtocolBuilder;
}

export const JmsProtocolBuilder: JmsProtocolBuilderStatic = Java.type("io.gatling.javaapi.jms.JmsProtocolBuilder");

interface JmsRequestReplyActionBuilder$MessageStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.jms.request.RequestReplyDslBuilder$Message*/
  ): io.gatling.javaapi.jms.JmsRequestReplyActionBuilder$Message;
}

export const JmsRequestReplyActionBuilder$Message: JmsRequestReplyActionBuilder$MessageStatic = Java.type(
  "io.gatling.javaapi.jms.JmsRequestReplyActionBuilder$Message"
);

interface JmsRequestReplyActionBuilder$QueueStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.jms.request.RequestReplyDslBuilder$Queue*/
  ): io.gatling.javaapi.jms.JmsRequestReplyActionBuilder$Queue;
}

export const JmsRequestReplyActionBuilder$Queue: JmsRequestReplyActionBuilder$QueueStatic = Java.type(
  "io.gatling.javaapi.jms.JmsRequestReplyActionBuilder$Queue"
);

interface JmsRequestReplyActionBuilder$TypedConditionStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.javaapi.jms.internal.ScalaJmsRequestReplyActionBuilderConditions$Typed*/
  ): io.gatling.javaapi.jms.JmsRequestReplyActionBuilder$TypedCondition;
}

export const JmsRequestReplyActionBuilder$TypedCondition: JmsRequestReplyActionBuilder$TypedConditionStatic = Java.type(
  "io.gatling.javaapi.jms.JmsRequestReplyActionBuilder$TypedCondition"
);

interface JmsRequestReplyActionBuilder$UntypedConditionStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.javaapi.jms.internal.ScalaJmsRequestReplyActionBuilderConditions$Untyped*/
  ): io.gatling.javaapi.jms.JmsRequestReplyActionBuilder$UntypedCondition;
}

export const JmsRequestReplyActionBuilder$UntypedCondition: JmsRequestReplyActionBuilder$UntypedConditionStatic =
  Java.type("io.gatling.javaapi.jms.JmsRequestReplyActionBuilder$UntypedCondition");

interface JmsRequestReplyActionBuilderStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.jms.request.RequestReplyDslBuilder*/
  ): io.gatling.javaapi.jms.JmsRequestReplyActionBuilder;
}

export const JmsRequestReplyActionBuilder: JmsRequestReplyActionBuilderStatic = Java.type(
  "io.gatling.javaapi.jms.JmsRequestReplyActionBuilder"
);

interface JmsSendActionBuilder$MessageStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.jms.request.SendDslBuilder$Message*/
  ): io.gatling.javaapi.jms.JmsSendActionBuilder$Message;
}

export const JmsSendActionBuilder$Message: JmsSendActionBuilder$MessageStatic = Java.type(
  "io.gatling.javaapi.jms.JmsSendActionBuilder$Message"
);

interface JmsSendActionBuilder$QueueStatic {
  readonly class: any;
  new (arg0: any /*io.gatling.jms.request.SendDslBuilder$Queue*/): io.gatling.javaapi.jms.JmsSendActionBuilder$Queue;
}

export const JmsSendActionBuilder$Queue: JmsSendActionBuilder$QueueStatic = Java.type(
  "io.gatling.javaapi.jms.JmsSendActionBuilder$Queue"
);

interface JmsSendActionBuilderStatic {
  readonly class: any;
  new (arg0: any /*io.gatling.jms.request.SendDslBuilder*/): io.gatling.javaapi.jms.JmsSendActionBuilder;
}

export const JmsSendActionBuilder: JmsSendActionBuilderStatic = Java.type(
  "io.gatling.javaapi.jms.JmsSendActionBuilder"
);

interface JmsStatic {
  readonly class: any;
  new (arg0: any /*scala.Function1*/): io.gatling.javaapi.jms.Jms;
}

export const Jms: JmsStatic = Java.type("io.gatling.javaapi.jms.Jms");

interface KafkaBuilderStatic {
  readonly class: any;
}

export const KafkaBuilder: KafkaBuilderStatic = Java.type("io.gatling.javaapi.kafka.KafkaBuilder");

interface KafkaDslStatic {
  readonly class: any;
  // readonly kafka:io.gatling.javaapi.kafka.Kafka;
  kafkaHeader(arg0: string): io.gatling.javaapi.core.CheckBuilder$Find<string>;
  kafkaKey(): io.gatling.javaapi.core.CheckBuilder$Find<string>;
  kafka(arg0: string): io.gatling.javaapi.kafka.KafkaBuilder;
  kafka(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.kafka.KafkaBuilder;
  avro(arg0: string, arg1: io.gatling.javaapi.core.Body): io.gatling.javaapi.kafka.SchemaBody;
  avroSubject(arg0: string, arg1: io.gatling.javaapi.core.Body): io.gatling.javaapi.kafka.SchemaBody;
  jsonSchema(arg0: string, arg1: io.gatling.javaapi.core.Body): io.gatling.javaapi.kafka.SchemaBody;
  jsonSchemaSubject(arg0: string, arg1: io.gatling.javaapi.core.Body): io.gatling.javaapi.kafka.SchemaBody;
  protobuf(arg0: string, arg1: io.gatling.javaapi.core.Body): io.gatling.javaapi.kafka.SchemaBody;
  protobufSubject(arg0: string, arg1: io.gatling.javaapi.core.Body): io.gatling.javaapi.kafka.SchemaBody;
}

export const KafkaDsl: KafkaDslStatic = Java.type("io.gatling.javaapi.kafka.KafkaDsl");

interface KafkaProtocolBuilderStatic {
  readonly class: any;
}

export const KafkaProtocolBuilder: KafkaProtocolBuilderStatic = Java.type(
  "io.gatling.javaapi.kafka.KafkaProtocolBuilder"
);

interface KafkaStatic {
  readonly class: any;
}

export const Kafka: KafkaStatic = Java.type("io.gatling.javaapi.kafka.Kafka");

interface LastWillBuilderStatic {
  readonly class: any;
}

export const LastWillBuilder: LastWillBuilderStatic = Java.type("io.gatling.javaapi.mqtt.LastWillBuilder");

interface Metadata$AsciiMarshallerStatic {
  readonly class: any;
}

export const Metadata$AsciiMarshaller: Metadata$AsciiMarshallerStatic = Java.type("io.grpc.Metadata$AsciiMarshaller");

interface Metadata$BinaryMarshallerStatic {
  readonly class: any;
}

export const Metadata$BinaryMarshaller: Metadata$BinaryMarshallerStatic = Java.type(
  "io.grpc.Metadata$BinaryMarshaller"
);

interface Metadata$KeyStatic {
  readonly class: any;
  of<T>(arg0: string, arg1: io.grpc.Metadata$AsciiMarshaller<T>): io.grpc.Metadata$Key<T>;
  of<T>(arg0: string, arg1: io.grpc.Metadata$BinaryMarshaller<T>): io.grpc.Metadata$Key<T>;
  of<T>(arg0: string, arg1: any /*io.grpc.Metadata$BinaryStreamMarshaller*/): io.grpc.Metadata$Key<T>;
}

export const Metadata$Key: Metadata$KeyStatic = Java.type("io.grpc.Metadata$Key");

interface MetadataStatic {
  readonly class: any;
  readonly ASCII_STRING_MARSHALLER: io.grpc.Metadata$AsciiMarshaller<string>;
  readonly BINARY_BYTE_MARSHALLER: io.grpc.Metadata$BinaryMarshaller<bytearray>;
  readonly BINARY_HEADER_SUFFIX: string;
  new (): io.grpc.Metadata;
}

export const Metadata: MetadataStatic = Java.type("io.grpc.Metadata");

interface MqttBuilderStatic {
  readonly class: any;
}

export const MqttBuilder: MqttBuilderStatic = Java.type("io.gatling.javaapi.mqtt.MqttBuilder");

interface MqttDslStatic {
  readonly class: any;
  // readonly mqtt:io.gatling.javaapi.mqtt.Mqtt;
  LastWill(arg0: string, arg1: io.gatling.javaapi.core.Body): io.gatling.javaapi.mqtt.LastWillBuilder;
  LastWill(
    arg0: Func<io.gatling.javaapi.core.Session, string>,
    arg1: io.gatling.javaapi.core.Body
  ): io.gatling.javaapi.mqtt.LastWillBuilder;
  mqtt(arg0: string): io.gatling.javaapi.mqtt.MqttBuilder;
  mqtt(arg0: Func<io.gatling.javaapi.core.Session, string>): io.gatling.javaapi.mqtt.MqttBuilder;
}

export const MqttDsl: MqttDslStatic = Java.type("io.gatling.javaapi.mqtt.MqttDsl");

interface MqttFixedHeaderStatic {
  readonly class: any;
  new (
    arg0: io.netty.handler.codec.mqtt.MqttMessageType,
    arg1: boolean,
    arg2: io.netty.handler.codec.mqtt.MqttQoS,
    arg3: boolean,
    arg4: int
  ): io.netty.handler.codec.mqtt.MqttFixedHeader;
}

export const MqttFixedHeader: MqttFixedHeaderStatic = Java.type("io.netty.handler.codec.mqtt.MqttFixedHeader");

interface MqttInboundMessageStatic {
  readonly class: any;
  new (
    timestamp: long,
    fixedHeader: io.netty.handler.codec.mqtt.MqttFixedHeader,
    variableHeader: io.netty.handler.codec.mqtt.MqttPublishVariableHeader,
    payload: bytearray
  ): io.gatling.mqtt.action.MqttInboundMessage;
  of(
    timestamp: long,
    message: any /*io.netty.handler.codec.mqtt.MqttPublishMessage*/
  ): io.gatling.mqtt.action.MqttInboundMessage;
}

export const MqttInboundMessage: MqttInboundMessageStatic = Java.type("io.gatling.mqtt.action.MqttInboundMessage");

interface MqttMessageTypeStatic {
  readonly CONNECT: io.netty.handler.codec.mqtt.MqttMessageType;
  readonly CONNACK: io.netty.handler.codec.mqtt.MqttMessageType;
  readonly PUBLISH: io.netty.handler.codec.mqtt.MqttMessageType;
  readonly PUBACK: io.netty.handler.codec.mqtt.MqttMessageType;
  readonly PUBREC: io.netty.handler.codec.mqtt.MqttMessageType;
  readonly PUBREL: io.netty.handler.codec.mqtt.MqttMessageType;
  readonly PUBCOMP: io.netty.handler.codec.mqtt.MqttMessageType;
  readonly SUBSCRIBE: io.netty.handler.codec.mqtt.MqttMessageType;
  readonly SUBACK: io.netty.handler.codec.mqtt.MqttMessageType;
  readonly UNSUBSCRIBE: io.netty.handler.codec.mqtt.MqttMessageType;
  readonly UNSUBACK: io.netty.handler.codec.mqtt.MqttMessageType;
  readonly PINGREQ: io.netty.handler.codec.mqtt.MqttMessageType;
  readonly PINGRESP: io.netty.handler.codec.mqtt.MqttMessageType;
  readonly DISCONNECT: io.netty.handler.codec.mqtt.MqttMessageType;
  readonly AUTH: io.netty.handler.codec.mqtt.MqttMessageType;

  readonly class: any;
  valueOf<T>(arg0: java.lang.Class<T>, arg1: string): T;
  valueOf(arg0: int): io.netty.handler.codec.mqtt.MqttMessageType;
  valueOf(arg0: string): io.netty.handler.codec.mqtt.MqttMessageType;
  values(): io.netty.handler.codec.mqtt.MqttMessageType[];
}

export const MqttMessageType: MqttMessageTypeStatic = Java.type("io.netty.handler.codec.mqtt.MqttMessageType");

interface MqttPropertiesStatic {
  readonly class: any;
  readonly ASSIGNED_CLIENT_IDENTIFIER: int;
  readonly AUTHENTICATION_DATA: int;
  readonly AUTHENTICATION_METHOD: int;
  readonly CONTENT_TYPE: int;
  readonly CORRELATION_DATA: int;
  readonly MAXIMUM_PACKET_SIZE: int;
  readonly MAXIMUM_QOS: int;
  readonly NO_PROPERTIES: io.netty.handler.codec.mqtt.MqttProperties;
  readonly PAYLOAD_FORMAT_INDICATOR: int;
  readonly PUBLICATION_EXPIRY_INTERVAL: int;
  readonly REASON_STRING: int;
  readonly RECEIVE_MAXIMUM: int;
  readonly REQUEST_PROBLEM_INFORMATION: int;
  readonly REQUEST_RESPONSE_INFORMATION: int;
  readonly RESPONSE_INFORMATION: int;
  readonly RESPONSE_TOPIC: int;
  readonly RETAIN_AVAILABLE: int;
  readonly SERVER_KEEP_ALIVE: int;
  readonly SERVER_REFERENCE: int;
  readonly SESSION_EXPIRY_INTERVAL: int;
  readonly SHARED_SUBSCRIPTION_AVAILABLE: int;
  readonly SUBSCRIPTION_IDENTIFIER: int;
  readonly SUBSCRIPTION_IDENTIFIER_AVAILABLE: int;
  readonly TOPIC_ALIAS: int;
  readonly TOPIC_ALIAS_MAXIMUM: int;
  readonly USER_PROPERTY: int;
  readonly WILDCARD_SUBSCRIPTION_AVAILABLE: int;
  readonly WILL_DELAY_INTERVAL: int;
  new (): io.netty.handler.codec.mqtt.MqttProperties;
}

export const MqttProperties: MqttPropertiesStatic = Java.type("io.netty.handler.codec.mqtt.MqttProperties");

interface MqttProtocolBuilderStatic {
  readonly class: any;
}

export const MqttProtocolBuilder: MqttProtocolBuilderStatic = Java.type("io.gatling.javaapi.mqtt.MqttProtocolBuilder");

interface MqttPublishVariableHeaderStatic {
  readonly class: any;
  new (arg0: string, arg1: int): io.netty.handler.codec.mqtt.MqttPublishVariableHeader;
  new (
    arg0: string,
    arg1: int,
    arg2: io.netty.handler.codec.mqtt.MqttProperties
  ): io.netty.handler.codec.mqtt.MqttPublishVariableHeader;
}

export const MqttPublishVariableHeader: MqttPublishVariableHeaderStatic = Java.type(
  "io.netty.handler.codec.mqtt.MqttPublishVariableHeader"
);

interface MqttQoSStatic {
  readonly AT_MOST_ONCE: io.netty.handler.codec.mqtt.MqttQoS;
  readonly AT_LEAST_ONCE: io.netty.handler.codec.mqtt.MqttQoS;
  readonly EXACTLY_ONCE: io.netty.handler.codec.mqtt.MqttQoS;
  readonly FAILURE: io.netty.handler.codec.mqtt.MqttQoS;

  readonly class: any;
  valueOf<T>(arg0: java.lang.Class<T>, arg1: string): T;
  valueOf(arg0: int): io.netty.handler.codec.mqtt.MqttQoS;
  valueOf(arg0: string): io.netty.handler.codec.mqtt.MqttQoS;
  values(): io.netty.handler.codec.mqtt.MqttQoS[];
}

export const MqttQoS: MqttQoSStatic = Java.type("io.netty.handler.codec.mqtt.MqttQoS");

interface MqttStatic {
  readonly class: any;
}

export const Mqtt: MqttStatic = Java.type("io.gatling.javaapi.mqtt.Mqtt");

interface OpenInjectionStep$ConstantRate$ConstantRateOpenInjectionStepStatic {
  readonly class: any;
  atOnceUsers(arg0: int): io.gatling.javaapi.core.OpenInjectionStep;
  nothingFor(arg0: java.time.Duration): io.gatling.javaapi.core.OpenInjectionStep;
}

export const OpenInjectionStep$ConstantRate$ConstantRateOpenInjectionStep: OpenInjectionStep$ConstantRate$ConstantRateOpenInjectionStepStatic =
  Java.type("io.gatling.javaapi.core.OpenInjectionStep$ConstantRate$ConstantRateOpenInjectionStep");

interface OpenInjectionStep$ConstantRateStatic {
  readonly class: any;
}

export const OpenInjectionStep$ConstantRate: OpenInjectionStep$ConstantRateStatic = Java.type(
  "io.gatling.javaapi.core.OpenInjectionStep$ConstantRate"
);

interface OpenInjectionStep$RampRate$DuringStatic {
  readonly class: any;
}

export const OpenInjectionStep$RampRate$During: OpenInjectionStep$RampRate$DuringStatic = Java.type(
  "io.gatling.javaapi.core.OpenInjectionStep$RampRate$During"
);

interface OpenInjectionStep$RampRate$RampRateOpenInjectionStepStatic {
  readonly class: any;
  atOnceUsers(arg0: int): io.gatling.javaapi.core.OpenInjectionStep;
  nothingFor(arg0: java.time.Duration): io.gatling.javaapi.core.OpenInjectionStep;
}

export const OpenInjectionStep$RampRate$RampRateOpenInjectionStep: OpenInjectionStep$RampRate$RampRateOpenInjectionStepStatic =
  Java.type("io.gatling.javaapi.core.OpenInjectionStep$RampRate$RampRateOpenInjectionStep");

interface OpenInjectionStep$RampRateStatic {
  readonly class: any;
}

export const OpenInjectionStep$RampRate: OpenInjectionStep$RampRateStatic = Java.type(
  "io.gatling.javaapi.core.OpenInjectionStep$RampRate"
);

interface OpenInjectionStep$RampStatic {
  readonly class: any;
}

export const OpenInjectionStep$Ramp: OpenInjectionStep$RampStatic = Java.type(
  "io.gatling.javaapi.core.OpenInjectionStep$Ramp"
);

interface OpenInjectionStep$Stairs$CompositeStatic {
  readonly class: any;
  atOnceUsers(arg0: int): io.gatling.javaapi.core.OpenInjectionStep;
  nothingFor(arg0: java.time.Duration): io.gatling.javaapi.core.OpenInjectionStep;
}

export const OpenInjectionStep$Stairs$Composite: OpenInjectionStep$Stairs$CompositeStatic = Java.type(
  "io.gatling.javaapi.core.OpenInjectionStep$Stairs$Composite"
);

interface OpenInjectionStep$Stairs$TimesStatic {
  readonly class: any;
}

export const OpenInjectionStep$Stairs$Times: OpenInjectionStep$Stairs$TimesStatic = Java.type(
  "io.gatling.javaapi.core.OpenInjectionStep$Stairs$Times"
);

interface OpenInjectionStep$StairsStatic {
  readonly class: any;
}

export const OpenInjectionStep$Stairs: OpenInjectionStep$StairsStatic = Java.type(
  "io.gatling.javaapi.core.OpenInjectionStep$Stairs"
);

interface OpenInjectionStep$StressPeakStatic {
  readonly class: any;
}

export const OpenInjectionStep$StressPeak: OpenInjectionStep$StressPeakStatic = Java.type(
  "io.gatling.javaapi.core.OpenInjectionStep$StressPeak"
);

interface OpenInjectionStepStatic {
  readonly class: any;
  atOnceUsers(arg0: int): io.gatling.javaapi.core.OpenInjectionStep;
  nothingFor(arg0: java.time.Duration): io.gatling.javaapi.core.OpenInjectionStep;
}

export const OpenInjectionStep: OpenInjectionStepStatic = Java.type("io.gatling.javaapi.core.OpenInjectionStep");

interface OptionalStatic {
  readonly class: any;
  empty<T>(): java.util.Optional<T>;
  of<T>(arg0: T): java.util.Optional<T>;
  ofNullable<T>(arg0: T): java.util.Optional<T>;
}

export const Optional: OptionalStatic = Java.type("java.util.Optional");

interface PacesStatic {
  readonly class: any;
}

export const Paces: PacesStatic = Java.type("io.gatling.javaapi.core.pause.Paces");

interface PauseType$CustomStatic {
  readonly class: any;
}

export const PauseType$Custom: PauseType$CustomStatic = Java.type("io.gatling.javaapi.core.PauseType$Custom");

interface PauseType$NormalWithPercentageDurationStatic {
  readonly class: any;
}

export const PauseType$NormalWithPercentageDuration: PauseType$NormalWithPercentageDurationStatic = Java.type(
  "io.gatling.javaapi.core.PauseType$NormalWithPercentageDuration"
);

interface PauseType$NormalWithStdDevDurationStatic {
  readonly class: any;
}

export const PauseType$NormalWithStdDevDuration: PauseType$NormalWithStdDevDurationStatic = Java.type(
  "io.gatling.javaapi.core.PauseType$NormalWithStdDevDuration"
);

interface PauseType$UniformDurationStatic {
  readonly class: any;
  new (arg0: java.time.Duration): io.gatling.javaapi.core.PauseType$UniformDuration;
}

export const PauseType$UniformDuration: PauseType$UniformDurationStatic = Java.type(
  "io.gatling.javaapi.core.PauseType$UniformDuration"
);

interface PauseType$UniformPercentageStatic {
  readonly class: any;
}

export const PauseType$UniformPercentage: PauseType$UniformPercentageStatic = Java.type(
  "io.gatling.javaapi.core.PauseType$UniformPercentage"
);

interface PauseTypeStatic {
  readonly class: any;
  readonly Constant: io.gatling.javaapi.core.PauseType;
  readonly Disabled: io.gatling.javaapi.core.PauseType;
  readonly Exponential: io.gatling.javaapi.core.PauseType;
}

export const PauseType: PauseTypeStatic = Java.type("io.gatling.javaapi.core.PauseType");

interface PausesStatic {
  readonly class: any;
}

export const Pauses: PausesStatic = Java.type("io.gatling.javaapi.core.pause.Pauses");

interface PerUserCounterBuilderStatic {
  readonly class: any;
}

export const PerUserCounterBuilder: PerUserCounterBuilderStatic = Java.type(
  "io.gatling.javaapi.core.PerUserCounterBuilder"
);

interface Polling$EveryStatic {
  readonly class: any;
  new (arg0: any /*io.gatling.http.request.builder.polling.PollingEveryStep*/): io.gatling.javaapi.http.Polling$Every;
}

export const Polling$Every: Polling$EveryStatic = Java.type("io.gatling.javaapi.http.Polling$Every");

interface PollingStatic {
  readonly class: any;
}

export const Polling: PollingStatic = Java.type("io.gatling.javaapi.http.Polling");

interface PopulationBuilderStatic {
  readonly class: any;
  new (arg0: any /*io.gatling.core.structure.PopulationBuilder*/): io.gatling.javaapi.core.PopulationBuilder;
}

export const PopulationBuilder: PopulationBuilderStatic = Java.type("io.gatling.javaapi.core.PopulationBuilder");

interface ProtocolBuilderStatic {
  readonly class: any;
}

export const ProtocolBuilder: ProtocolBuilderStatic = Java.type("io.gatling.javaapi.core.ProtocolBuilder");

interface ProxyStatic {
  readonly class: any;
}

export const Proxy: ProxyStatic = Java.type("io.gatling.javaapi.http.Proxy");

interface PublishActionBuilder$BaseStatic {
  readonly class: any;
}

export const PublishActionBuilder$Base: PublishActionBuilder$BaseStatic = Java.type(
  "io.gatling.javaapi.mqtt.PublishActionBuilder$Base"
);

interface PublishActionBuilder$CheckableStatic {
  readonly class: any;
}

export const PublishActionBuilder$Checkable: PublishActionBuilder$CheckableStatic = Java.type(
  "io.gatling.javaapi.mqtt.PublishActionBuilder$Checkable"
);

interface PublishActionBuilderStatic {
  readonly class: any;
  new (arg0: any /*io.gatling.mqtt.action.builder.PublishBuilder*/): io.gatling.javaapi.mqtt.PublishActionBuilder;
}

export const PublishActionBuilder: PublishActionBuilderStatic = Java.type(
  "io.gatling.javaapi.mqtt.PublishActionBuilder"
);

interface RandomSwitch$OnStatic {
  readonly class: any;
}

export const RandomSwitch$On: RandomSwitch$OnStatic = Java.type("io.gatling.javaapi.core.condition.RandomSwitch$On");

interface RandomSwitchOrElse$OnStatic {
  readonly class: any;
}

export const RandomSwitchOrElse$On: RandomSwitchOrElse$OnStatic = Java.type(
  "io.gatling.javaapi.core.condition.RandomSwitchOrElse$On"
);

interface RandomSwitchOrElse$OrElseStatic {
  readonly class: any;
}

export const RandomSwitchOrElse$OrElse: RandomSwitchOrElse$OrElseStatic = Java.type(
  "io.gatling.javaapi.core.condition.RandomSwitchOrElse$OrElse"
);

interface RandomSwitchOrElseStatic {
  readonly class: any;
}

export const RandomSwitchOrElse: RandomSwitchOrElseStatic = Java.type(
  "io.gatling.javaapi.core.condition.RandomSwitchOrElse"
);

interface RandomSwitchStatic {
  readonly class: any;
}

export const RandomSwitch: RandomSwitchStatic = Java.type("io.gatling.javaapi.core.condition.RandomSwitch");

interface RendezVousStatic {
  readonly class: any;
}

export const RendezVous: RendezVousStatic = Java.type("io.gatling.javaapi.core.pause.RendezVous");

interface Repeat$OnStatic {
  readonly class: any;
}

export const Repeat$On: Repeat$OnStatic = Java.type("io.gatling.javaapi.core.loop.Repeat$On");

interface RepeatStatic {
  readonly class: any;
}

export const Repeat: RepeatStatic = Java.type("io.gatling.javaapi.core.loop.Repeat");

interface RequestActionBuilderStatic {
  readonly class: any;
}

export const RequestActionBuilder: RequestActionBuilderStatic = Java.type(
  "io.gatling.javaapi.http.RequestActionBuilder"
);

interface RequestBodyStatic {
  readonly class: any;
}

export const RequestBody: RequestBodyStatic = Java.type("io.gatling.http.client.body.RequestBody");

interface RequestReplyActionBuilder$BaseStatic {
  readonly class: any;
}

export const RequestReplyActionBuilder$Base: RequestReplyActionBuilder$BaseStatic = Java.type(
  "io.gatling.javaapi.kafka.RequestReplyActionBuilder$Base"
);

interface RequestReplyActionBuilderStatic {
  readonly class: any;
}

export const RequestReplyActionBuilder: RequestReplyActionBuilderStatic = Java.type(
  "io.gatling.javaapi.kafka.RequestReplyActionBuilder"
);

interface RequestStatic {
  readonly class: any;
  new (
    arg0: string,
    arg1: any /*io.netty.handler.codec.http.HttpMethod*/,
    arg2: any /*io.gatling.http.client.uri.Uri*/,
    arg3: io.netty.handler.codec.http.HttpHeaders,
    arg4: java.util.List<io.netty.handler.codec.http.cookie.Cookie>,
    arg5: string,
    arg6: io.gatling.http.client.body.RequestBody,
    arg7: long,
    arg8: boolean,
    arg9: any /*io.gatling.http.client.LocalAddresses*/,
    arg10: any /*io.gatling.http.client.realm.Realm*/,
    arg11: any /*io.gatling.http.client.proxy.ProxyServer*/,
    arg12: string,
    arg13: string,
    arg14: Func<io.gatling.http.client.Request, io.gatling.http.client.Request>,
    arg15: any /*io.gatling.http.client.resolver.InetAddressNameResolver*/,
    arg16: boolean,
    arg17: any /*io.gatling.http.client.Http2PriorKnowledge*/,
    arg18: any /*io.gatling.http.client.Http2FlowControlWindows*/,
    arg19: string,
    arg20: any /*io.gatling.http.client.referrer.Referrer*/
  ): io.gatling.http.client.Request;
}

export const Request: RequestStatic = Java.type("io.gatling.http.client.Request");

interface RequestWithBodyActionBuilderStatic {
  readonly class: any;
}

export const RequestWithBodyActionBuilder: RequestWithBodyActionBuilderStatic = Java.type(
  "io.gatling.javaapi.http.RequestWithBodyActionBuilder"
);

interface ResponseBodyStatic {
  readonly class: any;
  apply(
    bodyLength: int,
    chunks: any /*scala.collection.immutable.List*/,
    charset: any /*java.nio.charset.Charset*/
  ): io.gatling.http.response.ResponseBody;
}

export const ResponseBody: ResponseBodyStatic = Java.type("io.gatling.http.response.ResponseBody");

interface ResponseStatic {
  readonly class: any;
  new (
    request: io.gatling.http.client.Request,
    startTimestamp: long,
    endTimestamp: long,
    status: io.netty.handler.codec.http.HttpResponseStatus,
    headers: io.netty.handler.codec.http.HttpHeaders,
    body: io.gatling.http.response.ResponseBody,
    checksums: any /*scala.collection.immutable.Map*/,
    isHttp2: boolean
  ): io.gatling.http.response.Response;
  apply(
    request: io.gatling.http.client.Request,
    startTimestamp: long,
    endTimestamp: long,
    status: io.netty.handler.codec.http.HttpResponseStatus,
    headers: io.netty.handler.codec.http.HttpHeaders,
    body: io.gatling.http.response.ResponseBody,
    checksums: any /*scala.collection.immutable.Map*/,
    isHttp2: boolean
  ): io.gatling.http.response.Response;
  curried(): any /*scala.Function1*/;
  tupled(): any /*scala.Function1*/;
  unapply(x$0: io.gatling.http.response.Response): any /*scala.Option*/;
}

export const Response: ResponseStatic = Java.type("io.gatling.http.response.Response");

interface RoundRobinSwitch$OnStatic {
  readonly class: any;
}

export const RoundRobinSwitch$On: RoundRobinSwitch$OnStatic = Java.type(
  "io.gatling.javaapi.core.condition.RoundRobinSwitch$On"
);

interface RoundRobinSwitchStatic {
  readonly class: any;
}

export const RoundRobinSwitch: RoundRobinSwitchStatic = Java.type("io.gatling.javaapi.core.condition.RoundRobinSwitch");

interface ScenarioBuilderStatic {
  readonly class: any;
}

export const ScenarioBuilder: ScenarioBuilderStatic = Java.type("io.gatling.javaapi.core.ScenarioBuilder");

interface SchemaBodyStatic {
  readonly class: any;
}

export const SchemaBody: SchemaBodyStatic = Java.type("io.gatling.javaapi.kafka.SchemaBody");

interface SendActionBuilder$BaseStatic {
  readonly class: any;
}

export const SendActionBuilder$Base: SendActionBuilder$BaseStatic = Java.type(
  "io.gatling.javaapi.kafka.SendActionBuilder$Base"
);

interface SendActionBuilderStatic {
  readonly class: any;
}

export const SendActionBuilder: SendActionBuilderStatic = Java.type("io.gatling.javaapi.kafka.SendActionBuilder");

interface SessionStatic {
  readonly class: any;
  new (arg0: any /*io.gatling.core.session.Session*/): io.gatling.javaapi.core.Session;
}

export const Session: SessionStatic = Java.type("io.gatling.javaapi.core.Session");

interface SharedQueueBuilderStatic {
  readonly class: any;
  new (arg0: string): io.gatling.javaapi.core.SharedQueueBuilder;
}

export const SharedQueueBuilder: SharedQueueBuilderStatic = Java.type("io.gatling.javaapi.core.SharedQueueBuilder");

interface SharedQueueTakeBuilderStatic {
  readonly class: any;
}

export const SharedQueueTakeBuilder: SharedQueueTakeBuilderStatic = Java.type(
  "io.gatling.javaapi.core.SharedQueueTakeBuilder"
);

interface Simulation$SetUpStatic {
  readonly class: any;
}

export const Simulation$SetUp: Simulation$SetUpStatic = Java.type("io.gatling.javaapi.core.Simulation$SetUp");

interface SimulationStatic {
  readonly class: any;
  new (): io.gatling.javaapi.core.Simulation;
}

export const Simulation: SimulationStatic = Java.type("io.gatling.javaapi.core.Simulation");

interface Slo$ConditionStepStatic {
  readonly class: any;
}

export const Slo$ConditionStep: Slo$ConditionStepStatic = Java.type("io.gatling.javaapi.core.Slo$ConditionStep");

interface Slo$GroupScopeStatic {
  readonly class: any;
}

export const Slo$GroupScope: Slo$GroupScopeStatic = Java.type("io.gatling.javaapi.core.Slo$GroupScope");

interface Slo$RequestScopeStatic {
  readonly class: any;
}

export const Slo$RequestScope: Slo$RequestScopeStatic = Java.type("io.gatling.javaapi.core.Slo$RequestScope");

interface Slo$ScopesStatic {
  readonly class: any;
}

export const Slo$Scopes: Slo$ScopesStatic = Java.type("io.gatling.javaapi.core.Slo$Scopes");

interface Slo$StatStepStatic {
  readonly class: any;
}

export const Slo$StatStep: Slo$StatStepStatic = Java.type("io.gatling.javaapi.core.Slo$StatStep");

interface SloStatic {
  readonly class: any;
}

export const Slo: SloStatic = Java.type("io.gatling.javaapi.core.Slo");

interface Sse$PrefixStatic {
  readonly class: any;
  readonly INSTANCE: io.gatling.javaapi.http.Sse$Prefix;
}

export const Sse$Prefix: Sse$PrefixStatic = Java.type("io.gatling.javaapi.http.Sse$Prefix");

interface SseAwaitActionBuilder$OnStatic {
  readonly class: any;
  new <T>(
    arg0: io.gatling.javaapi.http.SseAwaitActionBuilder<T, any /*java.lang.Object*/>,
    arg1: any /*scala.Function1*/
  ): io.gatling.javaapi.http.SseAwaitActionBuilder$On<T>;
}

export const SseAwaitActionBuilder$On: SseAwaitActionBuilder$OnStatic = Java.type(
  "io.gatling.javaapi.http.SseAwaitActionBuilder$On"
);

interface SseAwaitActionBuilderStatic {
  readonly class: any;
}

export const SseAwaitActionBuilder: SseAwaitActionBuilderStatic = Java.type(
  "io.gatling.javaapi.http.SseAwaitActionBuilder"
);

interface SseConnectActionBuilderStatic {
  readonly class: any;
}

export const SseConnectActionBuilder: SseConnectActionBuilderStatic = Java.type(
  "io.gatling.javaapi.http.SseConnectActionBuilder"
);

interface SseMessageCheck$TypedConditionStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.javaapi.http.internal.ScalaSseCheckConditions$Typed*/
  ): io.gatling.javaapi.http.SseMessageCheck$TypedCondition;
}

export const SseMessageCheck$TypedCondition: SseMessageCheck$TypedConditionStatic = Java.type(
  "io.gatling.javaapi.http.SseMessageCheck$TypedCondition"
);

interface SseMessageCheck$UntypedConditionStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.javaapi.http.internal.ScalaSseCheckConditions$Untyped*/
  ): io.gatling.javaapi.http.SseMessageCheck$UntypedCondition;
}

export const SseMessageCheck$UntypedCondition: SseMessageCheck$UntypedConditionStatic = Java.type(
  "io.gatling.javaapi.http.SseMessageCheck$UntypedCondition"
);

interface SseMessageCheckStatic {
  readonly class: any;
  new (arg0: any /*io.gatling.http.check.sse.SseMessageCheck*/): io.gatling.javaapi.http.SseMessageCheck;
}

export const SseMessageCheck: SseMessageCheckStatic = Java.type("io.gatling.javaapi.http.SseMessageCheck");

interface SseSetCheckActionBuilderStatic {
  readonly class: any;
}

export const SseSetCheckActionBuilder: SseSetCheckActionBuilderStatic = Java.type(
  "io.gatling.javaapi.http.SseSetCheckActionBuilder"
);

interface SseStatic {
  readonly class: any;
}

export const Sse: SseStatic = Java.type("io.gatling.javaapi.http.Sse");

interface StreamStatic {
  readonly class: any;
  builder(): any /*java.util.stream.Stream$Builder*/;
  concat<T>(arg0: java.util.stream.Stream<T>, arg1: java.util.stream.Stream<T>): java.util.stream.Stream<T>;
  empty<T>(): java.util.stream.Stream<T>;
  generate<T>(arg0: Supplier<T>): java.util.stream.Stream<T>;
  iterate<T>(arg0: T, arg1: Predicate<T>, arg2: UnaryOperator<T>): java.util.stream.Stream<T>;
  iterate<T>(arg0: T, arg1: UnaryOperator<T>): java.util.stream.Stream<T>;
  of<T>(arg0: T): java.util.stream.Stream<T>;
  of<T>(...arg0: T[]): java.util.stream.Stream<T>;
  ofNullable<T>(arg0: T): java.util.stream.Stream<T>;
}

export const Stream: StreamStatic = Java.type("java.util.stream.Stream");

interface StringStatic {
  readonly class: any;
  readonly CASE_INSENSITIVE_ORDER: any /*java.util.Comparator*/;
  new (arg0: any /*java.lang.StringBuilder*/): string;
  new (arg0: bytearray, arg1: int, arg2: int, arg3: any /*java.nio.charset.Charset*/): string;
  new (arg0: bytearray, arg1: string): string;
  new (arg0: bytearray, arg1: any /*java.nio.charset.Charset*/): string;
  new (arg0: bytearray, arg1: int, arg2: int): string;
  new (arg0: bytearray): string;
  new (arg0: any /*java.lang.StringBuffer*/): string;
  new (arg0: chararray, arg1: int, arg2: int): string;
  new (arg0: chararray): string;
  new (arg0: string): string;
  new (): string;
  new (arg0: bytearray, arg1: int, arg2: int, arg3: string): string;
  new (arg0: bytearray, arg1: int): string;
  new (arg0: bytearray, arg1: int, arg2: int, arg3: int): string;
  new (arg0: int[], arg1: int, arg2: int): string;
  copyValueOf(arg0: chararray): string;
  copyValueOf(arg0: chararray, arg1: int, arg2: int): string;
  format(arg0: string, ...arg1: any /*java.lang.Object*/[]): string;
  format(arg0: any /*java.util.Locale*/, arg1: string, ...arg2: any /*java.lang.Object*/[]): string;
  join(arg0: any /*java.lang.CharSequence*/, ...arg1: any /*java.lang.CharSequence*/[]): string;
  join(arg0: any /*java.lang.CharSequence*/, arg1: java.lang.Iterable<any /*java.lang.CharSequence*/>): string;
  valueOf(arg0: boolean): string;
  valueOf(arg0: char): string;
  valueOf(arg0: chararray): string;
  valueOf(arg0: chararray, arg1: int, arg2: int): string;
  valueOf(arg0: double): string;
  valueOf(arg0: float): string;
  valueOf(arg0: int): string;
  valueOf(arg0: any /*java.lang.Object*/): string;
  valueOf(arg0: long): string;
}

export const String: StringStatic = Java.type("java.lang.String");

interface StructureBuilderStatic {
  readonly class: any;
}

export const StructureBuilder: StructureBuilderStatic = Java.type("io.gatling.javaapi.core.StructureBuilder");

interface SubscribeActionBuilder$BaseStatic {
  readonly class: any;
}

export const SubscribeActionBuilder$Base: SubscribeActionBuilder$BaseStatic = Java.type(
  "io.gatling.javaapi.kafka.SubscribeActionBuilder$Base"
);

interface SubscribeActionBuilder$CheckableStatic {
  readonly class: any;
}

export const SubscribeActionBuilder$Checkable: SubscribeActionBuilder$CheckableStatic = Java.type(
  "io.gatling.javaapi.mqtt.SubscribeActionBuilder$Checkable"
);

interface SubscribeActionBuilderStatic {
  readonly class: any;
}

export const SubscribeActionBuilder: SubscribeActionBuilderStatic = Java.type(
  "io.gatling.javaapi.mqtt.SubscribeActionBuilder"
);

interface SystemStatic {
  readonly class: any;
  readonly err: any /*java.io.PrintStream*/;
  readonly in: any /*java.io.InputStream*/;
  readonly out: any /*java.io.PrintStream*/;
  console(): any /*java.io.Console*/;
  getSecurityManager(): any /*java.lang.SecurityManager*/;
  clearProperty(arg0: string): string;
  getProperty(arg0: string): string;
  getProperty(arg0: string, arg1: string): string;
  getenv(arg0: string): string;
  lineSeparator(): string;
  setProperty(arg0: string, arg1: string): string;
  getLogger(arg0: string): any /*java.lang.System$Logger*/;
  getLogger(arg0: string, arg1: any /*java.util.ResourceBundle*/): any /*java.lang.System$Logger*/;
  inheritedChannel(): any /*java.nio.channels.Channel*/;
  getenv(): java.util.Map<string, string>;
  getProperties(): any /*java.util.Properties*/;
  identityHashCode(arg0: any /*java.lang.Object*/): int;
  mapLibraryName(arg0: string): string;
  currentTimeMillis(): long;
  nanoTime(): long;
  arraycopy(arg0: any /*java.lang.Object*/, arg1: int, arg2: any /*java.lang.Object*/, arg3: int, arg4: int): void;
  exit(arg0: int): void;
  gc(): void;
  load(arg0: string): void;
  loadLibrary(arg0: string): void;
  runFinalization(): void;
  setErr(arg0: any /*java.io.PrintStream*/): void;
  setIn(arg0: any /*java.io.InputStream*/): void;
  setOut(arg0: any /*java.io.PrintStream*/): void;
  setProperties(arg0: any /*java.util.Properties*/): void;
  setSecurityManager(arg0: any /*java.lang.SecurityManager*/): void;
}

export const System: SystemStatic = Java.type("java.lang.System");

interface TemporalUnitStatic {
  readonly class: any;
}

export const TemporalUnit: TemporalUnitStatic = Java.type("java.time.temporal.TemporalUnit");

interface ThrottleStep$ReachIntermediateStatic {
  readonly class: any;
}

export const ThrottleStep$ReachIntermediate: ThrottleStep$ReachIntermediateStatic = Java.type(
  "io.gatling.javaapi.core.ThrottleStep$ReachIntermediate"
);

interface ThrottleStepStatic {
  readonly class: any;
}

export const ThrottleStep: ThrottleStepStatic = Java.type("io.gatling.javaapi.core.ThrottleStep");

interface UniformRandomSwitch$OnStatic {
  readonly class: any;
}

export const UniformRandomSwitch$On: UniformRandomSwitch$OnStatic = Java.type(
  "io.gatling.javaapi.core.condition.UniformRandomSwitch$On"
);

interface UniformRandomSwitchStatic {
  readonly class: any;
}

export const UniformRandomSwitch: UniformRandomSwitchStatic = Java.type(
  "io.gatling.javaapi.core.condition.UniformRandomSwitch"
);

interface UnsubscribeActionBuilderStatic {
  readonly class: any;
}

export const UnsubscribeActionBuilder: UnsubscribeActionBuilderStatic = Java.type(
  "io.gatling.javaapi.mqtt.UnsubscribeActionBuilder"
);

interface WaitForMessagesActionBuilderStatic {
  readonly class: any;
  readonly DEFAULT: io.gatling.javaapi.mqtt.WaitForMessagesActionBuilder;
}

export const WaitForMessagesActionBuilder: WaitForMessagesActionBuilderStatic = Java.type(
  "io.gatling.javaapi.mqtt.WaitForMessagesActionBuilder"
);

interface Ws$PrefixStatic {
  readonly class: any;
  readonly INSTANCE: io.gatling.javaapi.http.Ws$Prefix;
}

export const Ws$Prefix: Ws$PrefixStatic = Java.type("io.gatling.javaapi.http.Ws$Prefix");

interface WsAwaitActionBuilder$OnStatic {
  readonly class: any;
  new <T>(
    arg0: io.gatling.javaapi.http.WsAwaitActionBuilder<T, any /*java.lang.Object*/>,
    arg1: any /*scala.Function1*/
  ): io.gatling.javaapi.http.WsAwaitActionBuilder$On<T>;
}

export const WsAwaitActionBuilder$On: WsAwaitActionBuilder$OnStatic = Java.type(
  "io.gatling.javaapi.http.WsAwaitActionBuilder$On"
);

interface WsAwaitActionBuilderStatic {
  readonly class: any;
}

export const WsAwaitActionBuilder: WsAwaitActionBuilderStatic = Java.type(
  "io.gatling.javaapi.http.WsAwaitActionBuilder"
);

interface WsConnectActionBuilderStatic {
  readonly class: any;
}

export const WsConnectActionBuilder: WsConnectActionBuilderStatic = Java.type(
  "io.gatling.javaapi.http.WsConnectActionBuilder"
);

interface WsFrameCheck$Binary$TypedConditionStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.javaapi.http.internal.ScalaWsFrameCheckBinaryConditions$Typed*/
  ): io.gatling.javaapi.http.WsFrameCheck$Binary$TypedCondition;
}

export const WsFrameCheck$Binary$TypedCondition: WsFrameCheck$Binary$TypedConditionStatic = Java.type(
  "io.gatling.javaapi.http.WsFrameCheck$Binary$TypedCondition"
);

interface WsFrameCheck$Binary$UntypedConditionStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.javaapi.http.internal.ScalaWsFrameCheckBinaryConditions$Untyped*/
  ): io.gatling.javaapi.http.WsFrameCheck$Binary$UntypedCondition;
}

export const WsFrameCheck$Binary$UntypedCondition: WsFrameCheck$Binary$UntypedConditionStatic = Java.type(
  "io.gatling.javaapi.http.WsFrameCheck$Binary$UntypedCondition"
);

interface WsFrameCheck$BinaryStatic {
  readonly class: any;
  new (arg0: any /*io.gatling.http.check.ws.WsFrameCheck$Binary*/): io.gatling.javaapi.http.WsFrameCheck$Binary;
}

export const WsFrameCheck$Binary: WsFrameCheck$BinaryStatic = Java.type("io.gatling.javaapi.http.WsFrameCheck$Binary");

interface WsFrameCheck$Text$TypedConditionStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.javaapi.http.internal.ScalaWsFrameCheckTextConditions$Typed*/
  ): io.gatling.javaapi.http.WsFrameCheck$Text$TypedCondition;
}

export const WsFrameCheck$Text$TypedCondition: WsFrameCheck$Text$TypedConditionStatic = Java.type(
  "io.gatling.javaapi.http.WsFrameCheck$Text$TypedCondition"
);

interface WsFrameCheck$Text$UntypedConditionStatic {
  readonly class: any;
  new (
    arg0: any /*io.gatling.javaapi.http.internal.ScalaWsFrameCheckTextConditions$Untyped*/
  ): io.gatling.javaapi.http.WsFrameCheck$Text$UntypedCondition;
}

export const WsFrameCheck$Text$UntypedCondition: WsFrameCheck$Text$UntypedConditionStatic = Java.type(
  "io.gatling.javaapi.http.WsFrameCheck$Text$UntypedCondition"
);

interface WsFrameCheck$TextStatic {
  readonly class: any;
  new (arg0: any /*io.gatling.http.check.ws.WsFrameCheck$Text*/): io.gatling.javaapi.http.WsFrameCheck$Text;
}

export const WsFrameCheck$Text: WsFrameCheck$TextStatic = Java.type("io.gatling.javaapi.http.WsFrameCheck$Text");

interface WsFrameCheckStatic {
  readonly class: any;
}

export const WsFrameCheck: WsFrameCheckStatic = Java.type("io.gatling.javaapi.http.WsFrameCheck");

interface WsSendBinaryActionBuilderStatic {
  readonly class: any;
}

export const WsSendBinaryActionBuilder: WsSendBinaryActionBuilderStatic = Java.type(
  "io.gatling.javaapi.http.WsSendBinaryActionBuilder"
);

interface WsSendTextActionBuilderStatic {
  readonly class: any;
}

export const WsSendTextActionBuilder: WsSendTextActionBuilderStatic = Java.type(
  "io.gatling.javaapi.http.WsSendTextActionBuilder"
);

interface WsSetCheckActionBuilderStatic {
  readonly class: any;
}

export const WsSetCheckActionBuilder: WsSetCheckActionBuilderStatic = Java.type(
  "io.gatling.javaapi.http.WsSetCheckActionBuilder"
);

interface WsStatic {
  readonly class: any;
}

export const Ws: WsStatic = Java.type("io.gatling.javaapi.http.Ws");
