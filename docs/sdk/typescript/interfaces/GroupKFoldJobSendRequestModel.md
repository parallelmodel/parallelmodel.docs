[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GroupKFoldJobSendRequestModel

Defined in: [models.ts:3161](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3161)

Request contract for submitting a Group K Fold job.

## Properties

### input

> **input**: [`GroupKFoldJobSendRequestModel_GroupKFoldInputModel`](GroupKFoldJobSendRequestModel_GroupKFoldInputModel.md)

Defined in: [models.ts:3163](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3163)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3165](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3165)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3167](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3167)

Requested server-side execution timeout, in seconds.
