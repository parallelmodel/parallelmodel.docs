[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ParallelModelConfigurationException

Defined in: [transport.ts:12](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L12)

Error raised for invalid SDK configuration or input validation.

## Extends

- [`ParallelModelException`](ParallelModelException.md)

## Constructors

### Constructor

> **new ParallelModelConfigurationException**(`message`, `options?`): `ParallelModelConfigurationException`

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

`ParallelModelConfigurationException`

#### Inherited from

[`ParallelModelException`](ParallelModelException.md).[`constructor`](ParallelModelException.md#constructor)
