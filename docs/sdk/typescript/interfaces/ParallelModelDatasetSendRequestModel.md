[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelDatasetSendRequestModel\<TAlgorithmParams\>

Defined in: [models.ts:2044](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2044)

Dataset Send Request contract used by the ParallelModel SDK.

## Type Parameters

### TAlgorithmParams

`TAlgorithmParams` = `unknown`

Type of the dataset algorithm parameters.

## Properties

### input?

> `optional` **input?**: [`ParallelModelDatasetSendRequestModel_InputModel`](ParallelModelDatasetSendRequestModel_InputModel.md)\<`TAlgorithmParams`\> \| `null`

Defined in: [models.ts:2046](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2046)

Input data and configuration for the operation.

***

### output?

> `optional` **output?**: [`ParallelModelDatasetSendRequestModel_OutputModel`](ParallelModelDatasetSendRequestModel_OutputModel.md)\<`TAlgorithmParams`\> \| `null`

Defined in: [models.ts:2050](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2050)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number` \| `null`

Defined in: [models.ts:2048](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2048)

Requested server-side execution timeout, in seconds.
