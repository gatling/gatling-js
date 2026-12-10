import {
  ActionBuilder,
  CheckBuilder,
  Condition,
  Duration,
  Session,
  isDuration,
  toJvmDuration,
  underlyingSessionTo,
  wrapCondition
} from "@gatling.io/core";

import { underlyingSessionToJvmDynamicMessage, wrapToJvmDynamicMessage } from "./dynamic";
import { GrpcHeaders, wrapGrpcHeaders } from "./headers";
import JvmDescriptorsDescriptor = com.google.protobuf.Descriptors$Descriptor;
import JvmGrpcUnaryActionBuilder = io.gatling.javaapi.grpc.GrpcUnaryActionBuilder;
import JvmGrpcUnaryServiceBuilder = io.gatling.javaapi.grpc.GrpcUnaryServiceBuilder;

// FIXME ReqT, RespT
export interface GrpcUnaryActionBuilder extends GrpcHeaders<GrpcUnaryActionBuilder>, ActionBuilder {
  //callCredentials(credentials: CallCredentials): GrpcUnaryActionBuilder;
  //callCredentials(credentials: string): GrpcUnaryActionBuilder;
  //callCredentials(credentials: (session: Session) => CallCredentials): GrpcUnaryActionBuilder;
  // FIXME Force GrpcCheck?
  check(...checks: CheckBuilder[]): GrpcUnaryActionBuilder;
  /**
   * Define some checks to be applied only if some condition holds true
   *
   * @param condition - the condition, expressed as a Gatling Expression Language String
   * @returns the next DSL step
   */
  checkIf(condition: string): Condition<GrpcUnaryActionBuilder>;
  /**
   * Define some checks to be applied only if some condition holds true
   *
   * @param condition - the condition, expressed as a function
   * @returns the next DSL step
   */
  checkIf(condition: (session: Session) => boolean): Condition<GrpcUnaryActionBuilder>;
  deadlineAfter(duration: Duration): GrpcUnaryActionBuilder;
}

const wrapGrpcUnaryActionBuilder = (_underlying: JvmGrpcUnaryActionBuilder<any, any>): GrpcUnaryActionBuilder => ({
  _underlying,
  ...wrapGrpcHeaders(_underlying, wrapGrpcUnaryActionBuilder),
  /*callCredentials: (credentials) =>
    wrapGrpcUnaryActionBuilder(
      typeof credentials === "string"
        ? _underlying.callCredentials(credentials as string)
        : typeof credentials === "function"
          ? _underlying.callCredentials(underlyingSessionTo(credentials as any)) // FIXME ??
          : _underlying.callCredentials(credentials as any)
    ),*/
  check: (...checks) => wrapGrpcUnaryActionBuilder(_underlying.check(checks.map((check) => check._underlying))),
  checkIf: (condition: string | ((session: Session) => boolean)) =>
    wrapCondition(
      typeof condition === "function"
        ? _underlying.checkIf(underlyingSessionTo(condition))
        : _underlying.checkIf(condition),
      wrapGrpcUnaryActionBuilder
    ),
  deadlineAfter: (duration) => {
    if (isDuration(duration)) {
      return wrapGrpcUnaryActionBuilder(_underlying.deadlineAfter(toJvmDuration(duration)));
    }

    throw Error(`deadlineAfter() called with invalid argument ${duration}`);
  }
});

// FIXME ReqT
export interface GrpcUnaryServiceBuilder {
  serverConfiguration(serverConfigurationName: string): GrpcUnaryServiceBuilder;
  send(request: any): GrpcUnaryActionBuilder;
  send(request: (session: Session) => any): GrpcUnaryActionBuilder;
}

export const wrapGrpcUnaryServiceBuilder = (
  _underlying: JvmGrpcUnaryServiceBuilder<any, any>,
  inputDescriptor: JvmDescriptorsDescriptor
): GrpcUnaryServiceBuilder => {
  const toJvmDynamicMessage = wrapToJvmDynamicMessage(inputDescriptor);
  return {
    serverConfiguration: (serverConfigurationName) =>
      wrapGrpcUnaryServiceBuilder(_underlying.serverConfiguration(serverConfigurationName), inputDescriptor),
    send: (request) => {
      return wrapGrpcUnaryActionBuilder(
        typeof request === "function"
          ? _underlying.send(underlyingSessionToJvmDynamicMessage(request, toJvmDynamicMessage))
          : _underlying.send(toJvmDynamicMessage(request))
      );
    }
  };
};
