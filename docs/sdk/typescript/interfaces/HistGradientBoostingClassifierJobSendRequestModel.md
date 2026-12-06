[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HistGradientBoostingClassifierJobSendRequestModel

Defined in: [models.ts:1444](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1444)

Request contract for submitting a Hist Gradient Boosting Classifier job.

## Properties

### input

> **input**: [`HistGradientBoostingClassifierJobSendRequestModel_HistGradientBoostingClassifierInputModel`](HistGradientBoostingClassifierJobSendRequestModel_HistGradientBoostingClassifierInputModel.md)

Defined in: [models.ts:1446](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1446)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:1448](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1448)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1450](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1450)

Requested server-side execution timeout, in seconds.
