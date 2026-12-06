[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: BaggingRegressorJobSendRequestModel

Defined in: [models.ts:1163](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1163)

Request contract for submitting a Bagging Regressor job.

## Properties

### input

> **input**: [`BaggingRegressorJobSendRequestModel_BaggingRegressorInputModel`](BaggingRegressorJobSendRequestModel_BaggingRegressorInputModel.md)

Defined in: [models.ts:1165](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1165)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:1167](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1167)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1169](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1169)

Requested server-side execution timeout, in seconds.
