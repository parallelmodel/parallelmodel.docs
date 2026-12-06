[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelClusterPublishedRequestModel\<TInput\>

Defined in: [cluster-responses.ts:212](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L212)

Request contract in the published clustering job request.

## Type Parameters

### TInput

`TInput`

Type of the published job input payload.

## Properties

### job\_id

> **job\_id**: `string`

Defined in: [cluster-responses.ts:214](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L214)

Identifier of the remote job.

***

### json

> **json**: [`ParallelModelClusterPublishedPayloadModel`](ParallelModelClusterPublishedPayloadModel.md)\<`TInput`\>

Defined in: [cluster-responses.ts:216](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L216)

JSON payload of the published job request.

***

### subscription

> **subscription**: `string`

Defined in: [cluster-responses.ts:220](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L220)

Messaging subscription associated with the job.

***

### topic

> **topic**: `string`

Defined in: [cluster-responses.ts:218](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L218)

Messaging topic associated with the job.
