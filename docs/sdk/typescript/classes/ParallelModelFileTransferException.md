[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ParallelModelFileTransferException

Defined in: [transport.ts:18](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L18)

Error raised when reading an upload source or saving a downloaded file fails.

## Extends

- [`ParallelModelException`](ParallelModelException.md)

## Constructors

### Constructor

> **new ParallelModelFileTransferException**(`message`, `options?`): `ParallelModelFileTransferException`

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

`ParallelModelFileTransferException`

#### Inherited from

[`ParallelModelException`](ParallelModelException.md).[`constructor`](ParallelModelException.md#constructor)
