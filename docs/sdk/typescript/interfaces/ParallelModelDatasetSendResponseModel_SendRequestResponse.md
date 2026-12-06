[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelDatasetSendResponseModel\_SendRequestResponse\<TAlgorithmParams\>

Defined in: [models.ts:2312](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2312)

Dataset Send Response Model Send Request Response contract used by the ParallelModel SDK.

## Type Parameters

### TAlgorithmParams

`TAlgorithmParams` = `unknown`

Type of the dataset algorithm parameters.

## Properties

### job\_id?

> `optional` **job\_id?**: `string`

Defined in: [models.ts:2314](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2314)

Identifier of the remote job.

***

### json?

> `optional` **json?**: [`ParallelModelDatasetSendResponseModel_SendRequestJson`](ParallelModelDatasetSendResponseModel_SendRequestJson.md)\<`TAlgorithmParams`\> \| `null`

Defined in: [models.ts:2316](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2316)

JSON payload of the published job request.

***

### subscription?

> `optional` **subscription?**: `string` \| `null`

Defined in: [models.ts:2320](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2320)

Messaging subscription associated with the job.

***

### topic?

> `optional` **topic?**: `string` \| `null`

Defined in: [models.ts:2318](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2318)

Messaging topic associated with the job.
