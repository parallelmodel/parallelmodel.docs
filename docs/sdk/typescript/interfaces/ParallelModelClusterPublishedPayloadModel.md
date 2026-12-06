[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelClusterPublishedPayloadModel\<TInput\>

Defined in: cluster-responses.ts:228

Payload contract in the published clustering job request.

## Type Parameters

### TInput

`TInput`

Type of the published job input payload.

## Properties

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: cluster-responses.ts:240

Evaluation value for this contract.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: cluster-responses.ts:242

Whether graph artifacts are requested.

***

### input

> **input**: `TInput`

Defined in: cluster-responses.ts:234

Input data and configuration for the operation.

***

### job\_id

> **job\_id**: `string`

Defined in: cluster-responses.ts:230

Identifier of the remote job.

***

### model\_id

> **model\_id**: `string`

Defined in: cluster-responses.ts:232

Identifier of the ParallelModel model that owns the resource.

***

### output

> **output**: [`ParallelModelClusterPublishedOutputModel`](ParallelModelClusterPublishedOutputModel.md)

Defined in: cluster-responses.ts:238

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds

> **request\_timeout\_seconds**: `number`

Defined in: cluster-responses.ts:236

Requested server-side execution timeout, in seconds.
