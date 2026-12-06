[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StratifiedKFoldJobSendRequestModel

Defined in: [models.ts:3981](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3981)

Request contract for submitting a Stratified K Fold job.

## Properties

### input

> **input**: [`StratifiedKFoldJobSendRequestModel_StratifiedKFoldInputModel`](StratifiedKFoldJobSendRequestModel_StratifiedKFoldInputModel.md)

Defined in: [models.ts:3983](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3983)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3985](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3985)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3987](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3987)

Requested server-side execution timeout, in seconds.
