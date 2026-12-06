[**ParallelModel TypeScript SDK**](../index.md)

***

# Function: delay()

> **delay**(`ms`, `signal?`): `Promise`\<`void`\>

Defined in: [transport.ts:141](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L141)

Waits for the specified duration, rejecting if the supplied signal is aborted.

## Parameters

### ms

`number`

Duration in milliseconds.

### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

## Returns

`Promise`\<`void`\>

A promise that resolves after the delay.
