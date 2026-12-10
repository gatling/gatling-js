import {
  ActionBuilder,
  CheckBuilder,
  Duration,
  Session,
  isDuration,
  toJvmDuration,
  underlyingSessionTo
} from "@gatling.io/core";
import JvmSubscribeActionBuilder = io.gatling.javaapi.mqtt.SubscribeActionBuilder;
import JvmSession = io.gatling.javaapi.core.Session;

/**
 * The setters that the JVM SubscribeActionBuilder and SubscribeActionBuilder.Checkable have in common
 */
interface JvmSubscribeSetters<J> {
  qosAtMostOnce(): J;
  qosAtLeastOnce(): J;
  qosExactlyOnce(): J;
  noLocal(): J;
  retainAsPublished(): J;
  retainHandlingSendAtSubscribe(): J;
  retainHandlingSendAtNewSubscribe(): J;
  retainHandlingDontSend(): J;
  subscriptionIdentifier(arg0: Func<JvmSession, int | null>): J;
  subscriptionIdentifier(arg0: int): J;
  subscriptionIdentifier(arg0: string): J;
}

/**
 * The setters of a subscribe: QoS, subscription options and Subscription Identifier
 *
 * @typeParam T - the type of the builder
 */
export interface SubscribeSetters<T> {
  /**
   * Use an at-most-once QoS
   *
   * @returns a new instance
   */
  qosAtMostOnce(): T;

  /**
   * Use an at-least-once QoS
   *
   * @returns a new instance
   */
  qosAtLeastOnce(): T;

  /**
   * Use an exactly-once QoS
   *
   * @returns a new instance
   */
  qosExactlyOnce(): T;

  /**
   * MQTT 5 only: don't receive the messages this virtual user publishes to the subscribed topics.
   *
   * @returns a new instance
   */
  noLocal(): T;

  /**
   * MQTT 5 only: keep the retain flag of the messages forwarded for this subscription.
   *
   * @returns a new instance
   */
  retainAsPublished(): T;

  /**
   * MQTT 5 only: receive the retained messages when subscribing, the default.
   *
   * @returns a new instance
   */
  retainHandlingSendAtSubscribe(): T;

  /**
   * MQTT 5 only: receive the retained messages when subscribing, unless the subscription already
   * exists.
   *
   * @returns a new instance
   */
  retainHandlingSendAtNewSubscribe(): T;

  /**
   * MQTT 5 only: don't receive the retained messages when subscribing.
   *
   * @returns a new instance
   */
  retainHandlingDontSend(): T;

  /**
   * MQTT 5 only: set the Subscription Identifier (1 to 268,435,455), which the broker adds to the
   * messages it forwards for this subscription.
   *
   * @param id - the identifier
   * @returns a new instance
   */
  subscriptionIdentifier(id: number): T;

  /**
   * MQTT 5 only: set the Subscription Identifier (1 to 268,435,455), which the broker adds to the
   * messages it forwards for this subscription.
   *
   * @param id - the identifier, expressed as a Gatling Expression Language String
   * @returns a new instance
   */
  subscriptionIdentifier(id: string): T;

  /**
   * MQTT 5 only: set the Subscription Identifier (1 to 268,435,455), which the broker adds to the
   * messages it forwards for this subscription.
   *
   * @param id - the identifier, expressed as a function
   * @returns a new instance
   */
  subscriptionIdentifier(id: (session: Session) => number): T;
}

export namespace SubscribeActionBuilder {
  import JvmCheckable = io.gatling.javaapi.mqtt.SubscribeActionBuilder$Checkable;

  /**
   * A subscribe with an expectation, that can still take checks. Setting the QoS, subscription
   * options or Subscription Identifier keeps it checkable.
   */
  export interface Checkable extends ActionBuilder, SubscribeSetters<Checkable> {
    /**
     * Apply some checks. Can only be called once.
     *
     * @param checks - the checks
     * @returns a new ActionBuilder instance
     */
    check(...checks: Array<CheckBuilder>): SubscribeActionBuilder;
  }

  export const wrapCheckable = (_underlying: JvmCheckable): Checkable => ({
    _underlying,
    ...subscribeSettersImpl(_underlying, wrapCheckable),

    check: (...checks) => wrapSubscribeActionBuilder(_underlying.check(checks.map((cb) => cb._underlying)))
  });
}

/**
 * DSL for actions that subscribe to MQTT topics
 *
 * <p>Immutable, so all methods return a new occurrence and leave the original unmodified.
 */
export interface SubscribeActionBuilder extends ActionBuilder, SubscribeSetters<SubscribeActionBuilder> {
  // Checkable

  /**
   * Wait for the checks to complete
   *
   * @param timeout - the check timeout
   * @returns a new ActionBuilder instance
   */
  await(timeout: Duration): SubscribeActionBuilder.Checkable;

  /**
   * Perform checks in the background, meaning state will have to be reconciled with {@link
   * MqttDsl#waitForMessages()}
   *
   * @param timeout - the check timeout
   * @returns the next DSL step
   */
  expect(timeout: Duration): SubscribeActionBuilder.Checkable;
}

const subscribeSettersImpl = <J extends JvmSubscribeSetters<J>, T>(
  _underlying: J,
  wrap: (_underlying: J) => T
): SubscribeSetters<T> => ({
  qosAtMostOnce: () => wrap(_underlying.qosAtMostOnce()),
  qosAtLeastOnce: () => wrap(_underlying.qosAtLeastOnce()),
  qosExactlyOnce: () => wrap(_underlying.qosExactlyOnce()),

  noLocal: () => wrap(_underlying.noLocal()),
  retainAsPublished: () => wrap(_underlying.retainAsPublished()),
  retainHandlingSendAtSubscribe: () => wrap(_underlying.retainHandlingSendAtSubscribe()),
  retainHandlingSendAtNewSubscribe: () => wrap(_underlying.retainHandlingSendAtNewSubscribe()),
  retainHandlingDontSend: () => wrap(_underlying.retainHandlingDontSend()),

  subscriptionIdentifier: (id: number | string | ((session: Session) => number)) =>
    wrap(
      typeof id === "function"
        ? _underlying.subscriptionIdentifier(underlyingSessionTo(id))
        : typeof id === "number"
          ? _underlying.subscriptionIdentifier(id)
          : _underlying.subscriptionIdentifier(id)
    )
});

export const wrapSubscribeActionBuilder = (_underlying: JvmSubscribeActionBuilder): SubscribeActionBuilder => ({
  _underlying,
  ...subscribeSettersImpl(_underlying, wrapSubscribeActionBuilder),

  // Checkable

  await: (timeout: Duration) => {
    if (isDuration(timeout)) {
      return SubscribeActionBuilder.wrapCheckable(_underlying.await(toJvmDuration(timeout)));
    }

    throw Error(`await() called with invalid argument ${timeout}`);
  },

  expect: (timeout: Duration) => {
    if (isDuration(timeout)) {
      return SubscribeActionBuilder.wrapCheckable(_underlying.expect(toJvmDuration(timeout)));
    }

    throw Error(`expect() called with invalid argument ${timeout}`);
  }
});
