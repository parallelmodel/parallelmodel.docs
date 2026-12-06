[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ParallelModelException

Defined in: [transport.ts:3](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L3)

Base error type for SDK exceptions.

## Extends

- `Error`

## Extended by

- [`ParallelModelConfigurationException`](ParallelModelConfigurationException.md)
- [`ParallelModelResponseDecodeException`](ParallelModelResponseDecodeException.md)
- [`ParallelModelTransportException`](ParallelModelTransportException.md)
- [`ParallelModelFileTransferException`](ParallelModelFileTransferException.md)
- [`ParallelModelApiException`](ParallelModelApiException.md)

## Constructors

### Constructor

> **new ParallelModelException**(`message`, `options?`): `ParallelModelException`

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

`ParallelModelException`

#### Overrides

`Error.constructor`
