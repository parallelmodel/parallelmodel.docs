[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RidgeClassifierJobSendRequestModel

Defined in: [models.ts:5619](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5619)

Request contract for submitting a Ridge Classifier job.

## Properties

### input

> **input**: [`RidgeClassifierJobSendRequestModel_RidgeClassifierInputModel`](RidgeClassifierJobSendRequestModel_RidgeClassifierInputModel.md)

Defined in: [models.ts:5621](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5621)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelLinearModelOutputModel`](ParallelModelLinearModelOutputModel.md)

Defined in: [models.ts:5623](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5623)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5625](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5625)

Requested server-side execution timeout, in seconds.
