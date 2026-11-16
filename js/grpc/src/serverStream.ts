import {
  ActionBuilder,
  CheckBuilder,
  Condition,
  Duration,
  Session,
  isDuration,
  toJvmDuration,
  underlyingBiSessionTransform,
  underlyingSessionTo,
  wrapCondition,
  wrapActionBuilder,
  underlyingJvmXToXWithSessionToSession,
  underlyingJvmXToXWithBiSessionToSession
} from "@gatling.io/core";

import { transformJvmInboundMessages, underlyingSessionToJvmDynamicMessage, wrapToJvmDynamicMessage } from "./dynamic";
import { GrpcHeaders, wrapGrpcHeaders } from "./headers";
import {
  CallCredentials,
  GrpcInboundMessage,
  InitialTimestampFunction,
  jvmCallCredentials,
  MessageResponseTimePolicy,
  toJvmInitialTimestampFunction,
  toJvmMessageResponseTimePolicy
} from "./grpc";

import JvmDescriptorsDescriptor = com.google.protobuf.Descriptors$Descriptor;
import JvmGrpcServerStreamAwaitStreamEndActionBuilder = io.gatling.javaapi.grpc.GrpcServerStreamAwaitStreamEndActionBuilder;
import JvmGrpcServerStreamStreamSendActionBuilder = io.gatling.javaapi.grpc.GrpcServerStreamStreamSendActionBuilder;
import JvmGrpcServerStreamingServiceBuilder = io.gatling.javaapi.grpc.GrpcServerStreamingServiceBuilder;

// FIXME ReqT, RespT
export interface GrpcServerStreamAwaitStreamEndActionBuilder extends ActionBuilder {}

const wrapGrpcServerStreamAwaitStreamEndActionBuilder = (
  _underlying: JvmGrpcServerStreamAwaitStreamEndActionBuilder<any, any>
): GrpcServerStreamAwaitStreamEndActionBuilder => wrapActionBuilder(_underlying);

// FIXME ReqT, RespT
export interface GrpcServerStreamStreamSendActionBuilder extends ActionBuilder {}

const wrapGrpcServerStreamStreamSendActionBuilder = (
  _underlying: JvmGrpcServerStreamStreamSendActionBuilder<any, any>
): GrpcServerStreamStreamSendActionBuilder => wrapActionBuilder(_underlying);

// FIXME ReqT, RespT
export interface GrpcServerStreamingServiceBuilder extends GrpcHeaders<GrpcServerStreamingServiceBuilder> {
  // Chainable methods / global stream configuration

  /**
   * Set the call credentials of this stream, overriding the ones of the server configuration.
   *
   * @param credentials - the call credentials, a Gatling Expression Language String resolving to call
   *   credentials stored in the session, or a function computing them from the session
   */
  callCredentials(credentials: CallCredentials): GrpcServerStreamingServiceBuilder;
  callCredentials(credentials: string): GrpcServerStreamingServiceBuilder;
  callCredentials(credentials: (session: Session) => CallCredentials): GrpcServerStreamingServiceBuilder;
  // FIXME Force GrpcCheck?
  check(...checks: CheckBuilder[]): GrpcServerStreamingServiceBuilder;
  /**
   * Define some checks to be applied only if some condition holds true
   *
   * @param condition - the condition, expressed as a Gatling Expression Language String
   * @returns the next DSL step
   */
  checkIf(condition: string): Condition<GrpcServerStreamingServiceBuilder>;
  /**
   * Define some checks to be applied only if some condition holds true
   *
   * @param condition - the condition, expressed as a function
   * @returns the next DSL step
   */
  checkIf(condition: (session: Session) => boolean): Condition<GrpcServerStreamingServiceBuilder>;
  deadlineAfter(duration: Duration): GrpcServerStreamingServiceBuilder;
  messageRequestName(messageRequestName: string): GrpcServerStreamingServiceBuilder;
  messageRequestName(messageRequestName: (session: Session) => string): GrpcServerStreamingServiceBuilder;
  messageResponseTimePolicy(messageResponseTimePolicy: MessageResponseTimePolicy): GrpcServerStreamingServiceBuilder;
  messageResponseTimePolicy(initialTimestampFunction: InitialTimestampFunction): GrpcServerStreamingServiceBuilder;
  serverConfiguration(serverConfigurationName: string): GrpcServerStreamingServiceBuilder;
  streamName(streamName: string): GrpcServerStreamingServiceBuilder;

  // Terminal methods / specific actions

  // FIXME ReqT
  send(request: any): GrpcServerStreamStreamSendActionBuilder;
  send(request: (session: Session) => any): GrpcServerStreamStreamSendActionBuilder;
  processUnmatchedMessages(f: (messages: GrpcInboundMessage[], session: Session) => Session): ActionBuilder;
  awaitStreamEnd(): GrpcServerStreamAwaitStreamEndActionBuilder;
  awaitStreamEnd(reconcile: (main: Session, forked: Session) => Session): GrpcServerStreamAwaitStreamEndActionBuilder;
  awaitStreamEndAndProcessUnmatchedMessages(
    f: (messages: GrpcInboundMessage[], main: Session, forked: Session) => Session
  ): GrpcServerStreamAwaitStreamEndActionBuilder;
  cancel(): ActionBuilder;
}

export const wrapGrpcServerStreamingServiceBuilder =
  (
    inputDescriptor: JvmDescriptorsDescriptor
  ): ((_underlying: JvmGrpcServerStreamingServiceBuilder<any, any>) => GrpcServerStreamingServiceBuilder) =>
  (_underlying) => {
    const toJvmDynamicMessage = wrapToJvmDynamicMessage(inputDescriptor);
    const wrap = wrapGrpcServerStreamingServiceBuilder(inputDescriptor);
    return {
      ...wrapGrpcHeaders(_underlying, wrap),
      // Chainable methods / global stream configuration
      callCredentials: (credentials: CallCredentials | string | ((session: Session) => CallCredentials)) =>
        wrap(jvmCallCredentials(_underlying, credentials)),
      check: (...checks) => wrap(_underlying.check(checks.map((check) => check._underlying))),
      checkIf: (condition: string | ((session: Session) => boolean)) =>
        wrapCondition(
          typeof condition === "function"
            ? _underlying.checkIf(underlyingSessionTo(condition))
            : _underlying.checkIf(condition),
          wrap
        ),
      deadlineAfter: (duration) => {
        if (isDuration(duration)) {
          return wrap(_underlying.deadlineAfter(toJvmDuration(duration)));
        }

        throw Error(`deadlineAfter() called with invalid argument ${duration}`);
      },
      messageRequestName: (messageRequestName) =>
        wrap(
          typeof messageRequestName === "function"
            ? _underlying.messageRequestName(underlyingSessionTo(messageRequestName))
            : _underlying.messageRequestName(messageRequestName)
        ),
      messageResponseTimePolicy: (messageResponseTimePolicy) =>
        wrap(
          typeof messageResponseTimePolicy === "function"
            ? _underlying.messageResponseTimePolicy(toJvmInitialTimestampFunction(messageResponseTimePolicy))
            : _underlying.messageResponseTimePolicy(toJvmMessageResponseTimePolicy(messageResponseTimePolicy))
        ),
      serverConfiguration: (serverConfigurationName) => wrap(_underlying.serverConfiguration(serverConfigurationName)),
      streamName: (streamName) => wrap(_underlying.streamName(streamName)),
      // Terminal methods / specific actions
      send: (request) => {
        return wrapGrpcServerStreamStreamSendActionBuilder(
          typeof request === "function"
            ? _underlying.send(underlyingSessionToJvmDynamicMessage(request, toJvmDynamicMessage))
            : _underlying.send(toJvmDynamicMessage(request))
        );
      },
      processUnmatchedMessages: (f) =>
        wrapActionBuilder(
          _underlying.processUnmatchedMessages(underlyingJvmXToXWithSessionToSession(f, transformJvmInboundMessages))
        ),
      awaitStreamEnd: (reconcile?: (main: Session, forked: Session) => Session) =>
        wrapGrpcServerStreamAwaitStreamEndActionBuilder(
          typeof reconcile === "function"
            ? _underlying.awaitStreamEnd(underlyingBiSessionTransform(reconcile))
            : _underlying.awaitStreamEnd()
        ),
      awaitStreamEndAndProcessUnmatchedMessages: (f) =>
        wrapGrpcServerStreamAwaitStreamEndActionBuilder(
          // always the reconcile-aware variant, so a function without the forked Session simply ignores it
          // a JS function converts to both BiFunction and GrpcProcessMessagesAndReconcile, and GraalJS can't choose: select the overload explicitly
          (_underlying as any)[
            "awaitStreamEndAndProcessUnmatchedMessages(io.gatling.javaapi.grpc.GrpcProcessMessagesAndReconcile)"
          ](underlyingJvmXToXWithBiSessionToSession(f, transformJvmInboundMessages))
        ),
      cancel: () => wrapActionBuilder(_underlying.cancel())
    };
  };
