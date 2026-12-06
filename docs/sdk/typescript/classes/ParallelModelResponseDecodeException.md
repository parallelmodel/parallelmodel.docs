[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ParallelModelResponseDecodeException

Defined in: [transport.ts:14](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L14)

Error raised when a response cannot be decoded or does not match the expected shape.

## Extends

- [`ParallelModelException`](ParallelModelException.md)

## Constructors

### Constructor

> **new ParallelModelResponseDecodeException**(`message`, `options?`): `ParallelModelResponseDecodeException`

Defined in: [transport.ts:10](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L10)

Creates a ParallelModelException instance.

#### Parameters

##### message

`string`

Error message to expose to callers.

##### options?

`ErrorOptions`

Optional standard error options, including cause.

#### Returns

`ParallelModelResponseDecodeException`

#### Inherited from

[`ParallelModelException`](ParallelModelException.md).[`constructor`](ParallelModelException.md#constructor)
