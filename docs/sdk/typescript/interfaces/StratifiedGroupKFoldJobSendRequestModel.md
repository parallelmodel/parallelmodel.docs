[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StratifiedGroupKFoldJobSendRequestModel

Defined in: [models.ts:4108](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4108)

Request contract for submitting a Stratified Group K Fold job.

## Properties

### input

> **input**: [`StratifiedGroupKFoldJobSendRequestModel_StratifiedGroupKFoldInputModel`](StratifiedGroupKFoldJobSendRequestModel_StratifiedGroupKFoldInputModel.md)

Defined in: [models.ts:4110](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4110)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:4112](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4112)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4114](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4114)

Requested server-side execution timeout, in seconds.
