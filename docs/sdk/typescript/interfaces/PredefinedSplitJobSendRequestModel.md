[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PredefinedSplitJobSendRequestModel

Defined in: [models.ts:3604](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3604)

Request contract for submitting a Predefined Split job.

## Properties

### input

> **input**: [`PredefinedSplitJobSendRequestModel_PredefinedSplitInputModel`](PredefinedSplitJobSendRequestModel_PredefinedSplitInputModel.md)

Defined in: [models.ts:3606](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3606)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3608](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3608)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3610](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3610)

Requested server-side execution timeout, in seconds.
