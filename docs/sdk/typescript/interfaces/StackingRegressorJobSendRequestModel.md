[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StackingRegressorJobSendRequestModel

Defined in: [models.ts:1051](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1051)

Request contract for submitting a Stacking Regressor job.

## Properties

### input

> **input**: [`StackingRegressorJobSendRequestModel_StackingRegressorInputModel`](StackingRegressorJobSendRequestModel_StackingRegressorInputModel.md)

Defined in: [models.ts:1053](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1053)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:1055](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1055)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1057](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1057)

Requested server-side execution timeout, in seconds.
