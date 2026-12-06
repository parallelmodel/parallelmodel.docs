[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GridSearchCVJobSendRequestModel

Defined in: [models.ts:2727](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2727)

Request contract for submitting a Grid Search CV job.

## Properties

### input

> **input**: [`GridSearchCVJobSendRequestModel_GridSearchCVInputModel`](GridSearchCVJobSendRequestModel_GridSearchCVInputModel.md)

Defined in: [models.ts:2729](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2729)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:2731](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2731)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:2733](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2733)

Requested server-side execution timeout, in seconds.
