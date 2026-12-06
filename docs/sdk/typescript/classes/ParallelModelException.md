[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ParallelModelException

Defined in: transport.ts:3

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

Defined in: transport.ts:10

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
