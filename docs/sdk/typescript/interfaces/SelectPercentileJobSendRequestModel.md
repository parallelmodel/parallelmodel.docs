[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SelectPercentileJobSendRequestModel

Defined in: [models.ts:6504](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6504)

Request contract for submitting a Select Percentile job.

## Properties

### input

> **input**: [`SelectPercentileJobSendRequestModel_SelectPercentileInputModel`](SelectPercentileJobSendRequestModel_SelectPercentileInputModel.md)

Defined in: [models.ts:6506](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6506)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelFeatureSelectionOutputModel`](ParallelModelFeatureSelectionOutputModel.md)

Defined in: [models.ts:6508](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6508)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:6510](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6510)

Requested server-side execution timeout, in seconds.
