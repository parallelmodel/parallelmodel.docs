[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SequentialFeatureSelectorJobSendRequestModel

Defined in: [models.ts:6913](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6913)

Request contract for submitting a Sequential Feature Selector job.

## Properties

### input

> **input**: [`SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorInputModel`](SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorInputModel.md)

Defined in: [models.ts:6915](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6915)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelFeatureSelectionOutputModel`](ParallelModelFeatureSelectionOutputModel.md)

Defined in: [models.ts:6917](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6917)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:6919](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6919)

Requested server-side execution timeout, in seconds.
