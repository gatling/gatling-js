import { CoreDsl as JvmCoreDsl } from "@gatling.io/jvm-types";

import { Wrapper } from "./common";

import JvmSlo = io.gatling.javaapi.core.Slo;
import JvmSloConditionStep = io.gatling.javaapi.core.Slo$ConditionStep;
import JvmSloGroupScope = io.gatling.javaapi.core.Slo$GroupScope;
import JvmSloRequestScope = io.gatling.javaapi.core.Slo$RequestScope;
import JvmSloStatStep = io.gatling.javaapi.core.Slo$StatStep;

/**
 * A service level objective, built from one of the scopes of `slo`, for example
 * `slo.requests().errorRatio().lt(1)`.
 *
 * By default, an SLO applies to the whole run and fails the run when it is not met.
 *
 * Immutable, so all methods return a new occurrence and leave the original unmodified.
 */
export interface Slo extends Wrapper<JvmSlo> {
  /**
   * Check the SLO on each minute of the run, not on the whole run. Each minute with samples must
   * meet the condition. Gatling Enterprise only.
   *
   * @returns a new Slo
   */
  inEveryMinute(): Slo;

  /**
   * Check the SLO on each minute of the run, not on the whole run. This percentage of the minutes
   * with samples must meet the condition. Gatling Enterprise only.
   *
   * @param percent - the percentage of the minutes, in ]0, 100]
   * @returns a new Slo
   */
  inPercentOfMinutes(percent: number): Slo;
}

const wrapSlo = (_underlying: JvmSlo): Slo => ({
  _underlying,
  inEveryMinute: () => wrapSlo(_underlying.inEveryMinute()),
  inPercentOfMinutes: (percent) => wrapSlo(_underlying.inPercentOfMinutes(percent))
});

/**
 * The measures of request scopes.
 */
export interface SloRequestScope {
  /**
   * @returns the next step of the DSL
   */
  responseTime(): SloStatStep;

  /**
   * @returns the next step of the DSL
   */
  count(): SloConditionStep;

  /**
   * @returns the next step of the DSL
   */
  successCount(): SloConditionStep;

  /**
   * @returns the next step of the DSL
   */
  errorCount(): SloConditionStep;

  /**
   * @returns the next step of the DSL, in percent
   */
  successRatio(): SloConditionStep;

  /**
   * @returns the next step of the DSL, in percent
   */
  errorRatio(): SloConditionStep;

  /**
   * @returns the next step of the DSL, in requests per second
   */
  throughput(): SloConditionStep;
}

const wrapSloRequestScope = (_underlying: JvmSloRequestScope): SloRequestScope => ({
  responseTime: () => wrapSloStatStep(_underlying.responseTime()),
  count: () => wrapSloConditionStep(_underlying.count()),
  successCount: () => wrapSloConditionStep(_underlying.successCount()),
  errorCount: () => wrapSloConditionStep(_underlying.errorCount()),
  successRatio: () => wrapSloConditionStep(_underlying.successRatio()),
  errorRatio: () => wrapSloConditionStep(_underlying.errorRatio()),
  throughput: () => wrapSloConditionStep(_underlying.throughput())
});

/**
 * The measures of group scopes.
 */
export interface SloGroupScope {
  /**
   * From the start to the end of the group, pauses included. Gatling Enterprise only.
   *
   * @returns the next step of the DSL
   */
  duration(): SloStatStep;

  /**
   * The time spent in the requests of the group, pauses excluded.
   *
   * @returns the next step of the DSL
   */
  activeTime(): SloStatStep;

  /**
   * @returns the next step of the DSL
   */
  count(): SloConditionStep;

  /**
   * @returns the next step of the DSL
   */
  successCount(): SloConditionStep;

  /**
   * @returns the next step of the DSL
   */
  errorCount(): SloConditionStep;

  /**
   * @returns the next step of the DSL, in percent
   */
  successRatio(): SloConditionStep;

  /**
   * @returns the next step of the DSL, in percent
   */
  errorRatio(): SloConditionStep;

  /**
   * @returns the next step of the DSL, in groups per second
   */
  throughput(): SloConditionStep;
}

const wrapSloGroupScope = (_underlying: JvmSloGroupScope): SloGroupScope => ({
  duration: () => wrapSloStatStep(_underlying.duration()),
  activeTime: () => wrapSloStatStep(_underlying.activeTime()),
  count: () => wrapSloConditionStep(_underlying.count()),
  successCount: () => wrapSloConditionStep(_underlying.successCount()),
  errorCount: () => wrapSloConditionStep(_underlying.errorCount()),
  successRatio: () => wrapSloConditionStep(_underlying.successRatio()),
  errorRatio: () => wrapSloConditionStep(_underlying.errorRatio()),
  throughput: () => wrapSloConditionStep(_underlying.throughput())
});

/**
 * Picks the statistic of a distribution.
 */
export interface SloStatStep {
  /**
   * @returns the next step of the DSL
   */
  min(): SloConditionStep;

  /**
   * @returns the next step of the DSL
   */
  max(): SloConditionStep;

  /**
   * @returns the next step of the DSL
   */
  mean(): SloConditionStep;

  /**
   * @returns the next step of the DSL
   */
  stdDev(): SloConditionStep;

  /**
   * @param value - the percentile, in [0, 100]
   * @returns the next step of the DSL
   */
  percentile(value: number): SloConditionStep;
}

const wrapSloStatStep = (_underlying: JvmSloStatStep): SloStatStep => ({
  min: () => wrapSloConditionStep(_underlying.min()),
  max: () => wrapSloConditionStep(_underlying.max()),
  mean: () => wrapSloConditionStep(_underlying.mean()),
  stdDev: () => wrapSloConditionStep(_underlying.stdDev()),
  percentile: (value) => wrapSloConditionStep(_underlying.percentile(value))
});

/**
 * Sets the condition that the measure must meet.
 */
export interface SloConditionStep {
  /**
   * @param threshold - the upper bound, excluded
   * @returns a complete Slo
   */
  lt(threshold: number): Slo;

  /**
   * @param threshold - the upper bound, included
   * @returns a complete Slo
   */
  lte(threshold: number): Slo;

  /**
   * @param threshold - the lower bound, excluded
   * @returns a complete Slo
   */
  gt(threshold: number): Slo;

  /**
   * @param threshold - the lower bound, included
   * @returns a complete Slo
   */
  gte(threshold: number): Slo;

  /**
   * @param value - the expected value
   * @returns a complete Slo
   */
  is(value: number): Slo;

  /**
   * @param min - the lower bound
   * @param max - the upper bound
   * @param inclusive - whether the bounds are included, true by default
   * @returns a complete Slo
   */
  between(min: number, max: number, inclusive?: boolean): Slo;

  /**
   * @param values - the expected values
   * @returns a complete Slo
   */
  in(...values: number[]): Slo;
}

const wrapSloConditionStep = (_underlying: JvmSloConditionStep): SloConditionStep => ({
  lt: (threshold) => wrapSlo(_underlying.lt(threshold)),
  lte: (threshold) => wrapSlo(_underlying.lte(threshold)),
  gt: (threshold) => wrapSlo(_underlying.gt(threshold)),
  gte: (threshold) => wrapSlo(_underlying.gte(threshold)),
  is: (value) => wrapSlo(_underlying.is(value)),
  between: (min, max, inclusive) =>
    wrapSlo(inclusive !== undefined ? _underlying.between(min, max, inclusive) : _underlying.between(min, max)),
  in: (...values) => wrapSlo(_underlying.in(...values))
});

/**
 * The entry points of the SLO DSL, to be passed to `setUp(...).slos(...)`.
 */
export const slo = {
  /**
   * All the requests of the run, as one.
   *
   * @returns the next step of the DSL
   */
  requests: (): SloRequestScope => wrapSloRequestScope(JvmCoreDsl.slo.requests()),

  /**
   * Each request of the run, one by one.
   *
   * @returns the next step of the DSL
   */
  forEachRequest: (): SloRequestScope => wrapSloRequestScope(JvmCoreDsl.slo.forEachRequest()),

  /**
   * One request, by its groups then its name, for example `slo.request("Checkout", "Login")`.
   *
   * @param path - the first part of the path
   * @param pathParts - the next parts of the path, the last one being the request name
   * @returns the next step of the DSL
   */
  request: (path: string, ...pathParts: string[]): SloRequestScope =>
    wrapSloRequestScope(JvmCoreDsl.slo.request(path, ...pathParts)),

  /**
   * One group, by its path from the root group, for example `slo.group("Checkout", "Payment")`.
   *
   * @param path - the root group
   * @param pathParts - the nested groups
   * @returns the next step of the DSL
   */
  group: (path: string, ...pathParts: string[]): SloGroupScope =>
    wrapSloGroupScope(JvmCoreDsl.slo.group(path, ...pathParts)),

  /**
   * Each group of the run, one by one.
   *
   * @returns the next step of the DSL
   */
  forEachGroup: (): SloGroupScope => wrapSloGroupScope(JvmCoreDsl.slo.forEachGroup())
};
