[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ParallelModelTransportException

Defined in: [transport.ts:16](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L16)

Error raised when the underlying HTTP transport fails.

## Extends

- [`ParallelModelException`](ParallelModelException.md)

## Constructors

### Constructor

> **new ParallelModelTransportException**(`message`, `options?`): `ParallelModelTransportException`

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

`ParallelModelTransportException`

#### Inherited from

[`ParallelModelException`](ParallelModelException.md).[`constructor`](ParallelModelException.md#constructor)
