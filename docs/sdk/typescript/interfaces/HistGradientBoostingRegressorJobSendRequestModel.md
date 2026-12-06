[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HistGradientBoostingRegressorJobSendRequestModel

Defined in: [models.ts:1401](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1401)

Request contract for submitting a Hist Gradient Boosting Regressor job.

## Properties

### input

> **input**: [`HistGradientBoostingRegressorJobSendRequestModel_HistGradientBoostingRegressorInputModel`](HistGradientBoostingRegressorJobSendRequestModel_HistGradientBoostingRegressorInputModel.md)

Defined in: [models.ts:1403](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1403)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:1405](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1405)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1407](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1407)

Requested server-side execution timeout, in seconds.
