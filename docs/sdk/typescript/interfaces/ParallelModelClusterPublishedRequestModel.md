[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelClusterPublishedRequestModel\<TInput\>

Defined in: cluster-responses.ts:212

Request contract in the published clustering job request.

## Type Parameters

### TInput

`TInput`

Type of the published job input payload.

## Properties

### job\_id

> **job\_id**: `string`

Defined in: cluster-responses.ts:214

Identifier of the remote job.

***

### json

> **json**: [`ParallelModelClusterPublishedPayloadModel`](ParallelModelClusterPublishedPayloadModel.md)\<`TInput`\>

Defined in: cluster-responses.ts:216

JSON payload of the published job request.

***

### subscription

> **subscription**: `string`

Defined in: cluster-responses.ts:220

Messaging subscription associated with the job.

***

### topic

> **topic**: `string`

Defined in: cluster-responses.ts:218

Messaging topic associated with the job.
