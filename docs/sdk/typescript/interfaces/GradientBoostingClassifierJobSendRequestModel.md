[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GradientBoostingClassifierJobSendRequestModel

Defined in: [models.ts:1526](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1526)

Request contract for submitting a Gradient Boosting Classifier job.

## Properties

### input

> **input**: [`GradientBoostingClassifierJobSendRequestModel_GradientBoostingClassifierInputModel`](GradientBoostingClassifierJobSendRequestModel_GradientBoostingClassifierInputModel.md)

Defined in: [models.ts:1528](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1528)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:1530](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1530)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1532](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1532)

Requested server-side execution timeout, in seconds.
