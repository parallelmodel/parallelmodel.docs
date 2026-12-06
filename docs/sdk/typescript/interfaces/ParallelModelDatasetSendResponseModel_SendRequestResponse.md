[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelDatasetSendResponseModel\_SendRequestResponse\<TAlgorithmParams\>

Defined in: models.ts:2312

Dataset Send Response Model Send Request Response contract used by the ParallelModel SDK.

## Type Parameters

### TAlgorithmParams

`TAlgorithmParams` = `unknown`

Type of the dataset algorithm parameters.

## Properties

### job\_id?

> `optional` **job\_id?**: `string`

Defined in: models.ts:2314

Identifier of the remote job.

***

### json?

> `optional` **json?**: [`ParallelModelDatasetSendResponseModel_SendRequestJson`](ParallelModelDatasetSendResponseModel_SendRequestJson.md)\<`TAlgorithmParams`\> \| `null`

Defined in: models.ts:2316

JSON payload of the published job request.

***

### subscription?

> `optional` **subscription?**: `string` \| `null`

Defined in: models.ts:2320

Messaging subscription associated with the job.

***

### topic?

> `optional` **topic?**: `string` \| `null`

Defined in: models.ts:2318

Messaging topic associated with the job.
