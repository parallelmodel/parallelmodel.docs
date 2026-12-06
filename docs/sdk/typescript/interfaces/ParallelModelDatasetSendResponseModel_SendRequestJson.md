[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelDatasetSendResponseModel\_SendRequestJson\<TAlgorithmParams\>

Defined in: [models.ts:2327](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2327)

Dataset Send Response Model Send Request Json contract used by the ParallelModel SDK.

## Type Parameters

### TAlgorithmParams

`TAlgorithmParams` = `unknown`

Type of the dataset algorithm parameters.

## Properties

### input?

> `optional` **input?**: [`ParallelModelDatasetSendRequestModel_InputModel`](ParallelModelDatasetSendRequestModel_InputModel.md)\<`TAlgorithmParams`\> \| `null`

Defined in: [models.ts:2333](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2333)

Input data and configuration for the operation.

***

### job\_id?

> `optional` **job\_id?**: `string`

Defined in: [models.ts:2329](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2329)

Identifier of the remote job.

***

### model\_id?

> `optional` **model\_id?**: `string`

Defined in: [models.ts:2331](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2331)

Identifier of the ParallelModel model that owns the resource.

***

### output?

> `optional` **output?**: [`ParallelModelDatasetSendResponseModel_OutputResponse`](ParallelModelDatasetSendResponseModel_OutputResponse.md)\<`TAlgorithmParams`\> \| `null`

Defined in: [models.ts:2337](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2337)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number` \| `null`

Defined in: [models.ts:2335](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2335)

Requested server-side execution timeout, in seconds.
