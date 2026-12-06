[**ParallelModel TypeScript SDK**](../index.md)

***

# Function: timeoutSignal()

> **timeoutSignal**(`ms`, `signal?`): `AbortSignal`

Defined in: [transport.ts:133](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L133)

Creates a timeout abort signal, optionally combined with a caller-provided signal.

## Parameters

### ms

`number`

Duration in milliseconds.

### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

## Returns

`AbortSignal`

The combined or timeout-only abort signal.
