[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelDatasetSendResponseModel\<TAlgorithmParams\>

Defined in: [models.ts:2289](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2289)

Dataset Send Response contract used by the ParallelModel SDK.

## Type Parameters

### TAlgorithmParams

`TAlgorithmParams` = `unknown`

Type of the dataset algorithm parameters.

## Properties

### elapsed\_milliseconds?

> `optional` **elapsed\_milliseconds?**: `number`

Defined in: [models.ts:2295](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2295)

Reported elapsed execution time in milliseconds.

***

### end\_time?

> `optional` **end\_time?**: `string`

Defined in: [models.ts:2293](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2293)

Reported operation end timestamp.

***

### job\_id?

> `optional` **job\_id?**: `string`

Defined in: [models.ts:2299](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2299)

Identifier of the remote job.

***

### send\_request\_model?

> `optional` **send\_request\_model?**: [`ParallelModelDatasetSendResponseModel_SendRequestResponse`](ParallelModelDatasetSendResponseModel_SendRequestResponse.md)\<`TAlgorithmParams`\> \| `null`

Defined in: [models.ts:2305](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2305)

Published job request returned by the API.

***

### start\_time?

> `optional` **start\_time?**: `string`

Defined in: [models.ts:2291](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2291)

Reported operation start timestamp.

***

### status?

> `optional` **status?**: `string` \| `null`

Defined in: [models.ts:2297](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2297)

Reported status of the resource, job, or operation.

***

### subscription?

> `optional` **subscription?**: `string` \| `null`

Defined in: [models.ts:2303](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2303)

Messaging subscription associated with the job.

***

### topic?

> `optional` **topic?**: `string` \| `null`

Defined in: [models.ts:2301](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2301)

Messaging topic associated with the job.
