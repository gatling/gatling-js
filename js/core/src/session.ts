import { asByteArray } from "./gatlingJvm/byteArrays";
import { asJava } from "./gatlingJvm/collections";
import { Duration, toJvmDuration } from "./utils/duration";
import { Wrapper } from "./common";

import JvmSession = io.gatling.javaapi.core.Session;

/**
 * The state of a given virtual user.
 *
 * <p>Immutable, so all methods return a new occurrence and leave the original unmodified.
 */
export interface Session extends Wrapper<JvmSession> {
  /**
   * Get a stored value by its key
   *
   * @param key - the storage key
   * @typeParam T - the type of the desired value
   * @returns the value if it exists, null otherwise
   */
  get<T>(key: string): T;

  /**
   * Create a new instance updated with a given attribute, possibly overriding an existing one
   *
   * @param key - the attribute key
   * @param value - the attribute value
   * @returns a new instance with the new stored attribute
   */
  set(key: string, value: any): Session;

  /**
   * Create a new instance updated with a given byte array (number[]), possibly overriding an existing one
   *
   * @param key - the attribute key
   * @param value - the attribute value
   * @returns a new instance with the new stored attribute
   */
  setByteArray(key: string, value: number[]): Session;

  /**
   * Create a new instance updated with multiple attributes, possibly overriding existing ones
   *
   * @param newAttributes - the new attributes
   * @returns a new instance with the new stored attributes
   */
  setAll(newAttributes: Record<string, any>): Session;

  /**
   * Create a new instance updated with an attribute removed
   *
   * @param key - the key of the attribute to remove
   * @returns a new instance with the attribute removed
   */
  remove(key: string): Session;

  /**
   * Create a new instance updated with all attributes removed except Gatling internal ones
   *
   * @returns a new instance with a reset user state
   */
  reset(): Session;

  /**
   * Create a new instance updated with multiple attributes removed
   *
   * @param keys - the keys of the attributes to remove
   * @returns a new instance with the attributes removed
   */
  removeAll(...keys: string[]): Session;

  /**
   * Check if the Session contains a given attribute key
   *
   * @param key - the attribute key
   * @returns true is the key is defined
   */
  contains(key: string): boolean;

  /**
   * @returns if the Session's status is failure
   */
  isFailed(): boolean;

  /**
   * Create a new instance with the status forced to "succeeded"
   *
   * @returns a new instance with the new status
   */
  markAsSucceeded(): Session;

  /**
   * Create a new instance with the status forced to "failed"
   *
   * @returns a new instance with the new status
   */
  markAsFailed(): Session;

  /**
   * Create a new instance with the status of the innermost group forced to "succeeded", leaving the
   * virtual user's status and the enclosing groups untouched. A forced status is final: the last
   * markGroupAs* call wins over failures that happen afterwards. Does nothing outside a group.
   *
   * @returns a new instance with the new group status
   */
  markGroupAsSucceeded(): Session;

  /**
   * Create a new instance with the status of the innermost group forced to "failed", leaving the
   * virtual user's status and the enclosing groups untouched. A forced status is final: the last
   * markGroupAs* call wins. Does nothing outside a group.
   *
   * @returns a new instance with the new group status
   */
  markGroupAsFailed(): Session;

  /**
   * Create a new instance with the status of the innermost open group with the given name forced to
   * "succeeded". Same semantics as {@link Session.markGroupAsSucceeded}. Does nothing if no such
   * group is open.
   *
   * @param groupName - the name of the group
   * @returns a new instance with the new group status
   */
  markGroupAsSucceededByName(groupName: string): Session;

  /**
   * Create a new instance with the status of the innermost open group with the given name forced to
   * "failed". Same semantics as {@link Session.markGroupAsFailed}. Does nothing if no such group is
   * open.
   *
   * @param groupName - the name of the group
   * @returns a new instance with the new group status
   */
  markGroupAsFailedByName(groupName: string): Session;

  /**
   * Create a new instance with the status of all the open groups forced to "succeeded". Same
   * semantics as {@link Session.markGroupAsSucceeded}. Does nothing outside a group.
   *
   * @returns a new instance with the new group statuses
   */
  markAllGroupsAsSucceeded(): Session;

  /**
   * Create a new instance with the status of all the open groups forced to "failed". Same semantics
   * as {@link Session.markGroupAsFailed}. Does nothing outside a group.
   *
   * @returns a new instance with the new group statuses
   */
  markAllGroupsAsFailed(): Session;

  /**
   * @returns if the innermost group's status is failed, false outside a group
   */
  isGroupFailed(): boolean;

  /**
   * Provide the name of the scenario of the virtual user
   *
   * @returns the virtual user's scenario name
   */
  scenario(): string;

  /**
   * Provide the list of groups at the current position for the virtual user
   *
   * @returns the list of groups, from shallowest to deepest
   */
  groups(): string[];

  /**
   * Provide the unique (for this injector) id of the virtual user
   *
   * @returns the virtual user's id
   */
  userId(): number;

  /**
   * Provide a representation of the Session content
   *
   * @returns the Session content as a pretty printed string
   */
  toString(): string;
}

// A class rather than an object literal: wrapSession is called on every session callback, and methods defined on the
// prototype don't allocate one closure per method on each call
class SessionImpl implements Session {
  constructor(readonly _underlying: JvmSession) {}

  get<T>(key: string): T {
    return this._underlying.get(key);
  }

  // FIXME won't work on feeders
  set(key: string, value: any): Session {
    return new SessionImpl(this._underlying.set(key, asJava(value)));
  }

  // FIXME ???
  setByteArray(key: string, value: number[]): Session {
    return new SessionImpl(this._underlying.set(key, asByteArray(value)));
  }

  setAll(newAttributes: Record<string, any>): Session {
    let session = this._underlying;
    for (const key in newAttributes) {
      session = session.set(key, asJava(newAttributes[key]));
    }
    return new SessionImpl(session);
  }

  remove(key: string): Session {
    return new SessionImpl(this._underlying.remove(key));
  }

  reset(): Session {
    return new SessionImpl(this._underlying.reset());
  }

  removeAll(...keys: string[]): Session {
    return new SessionImpl(this._underlying.removeAll(...keys));
  }

  contains(key: string): boolean {
    return this._underlying.contains(key);
  }

  isFailed(): boolean {
    return this._underlying.isFailed();
  }

  markAsSucceeded(): Session {
    return new SessionImpl(this._underlying.markAsSucceeded());
  }

  markAsFailed(): Session {
    return new SessionImpl(this._underlying.markAsFailed());
  }

  markGroupAsSucceeded(): Session {
    return new SessionImpl(this._underlying.markGroupAsSucceeded());
  }

  markGroupAsFailed(): Session {
    return new SessionImpl(this._underlying.markGroupAsFailed());
  }

  markGroupAsSucceededByName(groupName: string): Session {
    return new SessionImpl(this._underlying.markGroupAsSucceededByName(groupName));
  }

  markGroupAsFailedByName(groupName: string): Session {
    return new SessionImpl(this._underlying.markGroupAsFailedByName(groupName));
  }

  markAllGroupsAsSucceeded(): Session {
    return new SessionImpl(this._underlying.markAllGroupsAsSucceeded());
  }

  markAllGroupsAsFailed(): Session {
    return new SessionImpl(this._underlying.markAllGroupsAsFailed());
  }

  isGroupFailed(): boolean {
    return this._underlying.isGroupFailed();
  }

  scenario(): string {
    return this._underlying.scenario();
  }

  groups(): string[] {
    return this._underlying.groups();
  }

  userId(): number {
    return this._underlying.userId();
  }

  toString(): string {
    return this._underlying.toString();
  }
}

export const wrapSession = (_underlying: JvmSession): Session => new SessionImpl(_underlying);

export type Expression<T> = T | ((session: Session) => T);

export type SessionTransform = (session: Session) => Session;
export const underlyingSessionTransform =
  (f: SessionTransform): ((jvmSession: JvmSession) => JvmSession) =>
  (jvmSession: JvmSession) =>
    f(wrapSession(jvmSession))._underlying;

export type BiSessionTransform = (main: Session, forked: Session) => Session;
export const underlyingBiSessionTransform =
  (f: BiSessionTransform): ((jvmMain: JvmSession, jvmForked: JvmSession) => JvmSession) =>
  (jvmMain: JvmSession, jvmForked: JvmSession) =>
    f(wrapSession(jvmMain), wrapSession(jvmForked))._underlying;

export type SessionTo<T> = (session: Session) => T;
export const underlyingSessionTo =
  <T>(f: SessionTo<T>): ((jvmSession: JvmSession) => T) =>
  (jvmSession: JvmSession) =>
    f(wrapSession(jvmSession));

export const isSessionTo = <T>(value: Expression<T>): value is SessionTo<T> => typeof value === "function";

export const underlyingSessionToJava =
  <T>(f: SessionTo<T>): ((jvmSession: JvmSession) => unknown) =>
  (jvmSession: JvmSession) =>
    asJava(f(wrapSession(jvmSession)));

export const underlyingSessionToDuration =
  (f: SessionTo<Duration>): ((jvmSession: JvmSession) => java.time.Duration) =>
  (jvmSession: JvmSession) =>
    toJvmDuration(f(wrapSession(jvmSession)));

export type XWithSessionTo<X, X2> = (x: X, session: Session) => X2;
export const underlyingXWithSessionTo =
  <X, X2>(f: XWithSessionTo<X, X2>): ((x: X, jvmSession: JvmSession) => X2) =>
  (x: X, jvmSession: JvmSession) =>
    f(x, wrapSession(jvmSession));

export const underlyingXWithSessionToSession =
  <X>(f: XWithSessionTo<X, Session>): ((x: X, jvmSession: JvmSession) => JvmSession) =>
  (x: X, jvmSession: JvmSession) =>
    f(x, wrapSession(jvmSession))._underlying;

export const underlyingJvmXToXWithSessionToSession =
  <X, JvmX>(
    f: XWithSessionTo<X[], Session>,
    wrap: (jvmXs: JvmX[]) => X[]
  ): ((jvmXs: JvmX[], jvmSession: JvmSession) => JvmSession) =>
  (jvmXs: JvmX[], jvmSession: JvmSession) =>
    f(wrap(jvmXs), wrapSession(jvmSession))._underlying;

export type XWithBiSessionTo<X, X2> = (x: X, main: Session, forked: Session) => X2;
export const underlyingJvmXToXWithBiSessionToSession =
  <X, JvmX>(
    f: XWithBiSessionTo<X[], Session>,
    wrap: (jvmXs: JvmX[]) => X[]
  ): ((jvmXs: JvmX[], jvmMain: JvmSession, jvmForked: JvmSession) => JvmSession) =>
  (jvmXs: JvmX[], jvmMain: JvmSession, jvmForked: JvmSession) =>
    f(wrap(jvmXs), wrapSession(jvmMain), wrapSession(jvmForked))._underlying;
