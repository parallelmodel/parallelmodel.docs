[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GroupShuffleSplitJobSendRequestModel

Defined in: [models.ts:3833](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3833)

Request contract for submitting a Group Shuffle Split job.

## Properties

### input

> **input**: [`GroupShuffleSplitJobSendRequestModel_GroupShuffleSplitInputModel`](GroupShuffleSplitJobSendRequestModel_GroupShuffleSplitInputModel.md)

Defined in: [models.ts:3835](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3835)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3837](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3837)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3839](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3839)

Requested server-side execution timeout, in seconds.
