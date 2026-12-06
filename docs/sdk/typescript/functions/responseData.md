[**ParallelModel TypeScript SDK**](../index.md)

***

# Function: responseData()

> **responseData**\<`T`\>(`r`): `T`

Defined in: transport.ts:253

Extracts decoded JSON data from a response envelope or throws when it is null.

## Type Parameters

### T

`T`

Type of the decoded response or algorithm parameter object, as specified by the signature.

## Parameters

### r

[`ParallelModelResponse`](../interfaces/ParallelModelResponse.md)\<`T`\>

Decoded HTTP response envelope.

## Returns

`T`

The decoded non-null response data.
