[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GradientBoostingRegressorJobSendRequestModel

Defined in: [models.ts:1216](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1216)

Request contract for submitting a Gradient Boosting Regressor job.

## Properties

### input

> **input**: [`GradientBoostingRegressorJobSendRequestModel_GradientBoostingRegressorInputModel`](GradientBoostingRegressorJobSendRequestModel_GradientBoostingRegressorInputModel.md)

Defined in: [models.ts:1218](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1218)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:1220](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1220)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1222](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1222)

Requested server-side execution timeout, in seconds.
