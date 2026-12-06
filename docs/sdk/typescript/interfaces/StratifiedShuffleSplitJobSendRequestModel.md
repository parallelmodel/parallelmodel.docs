[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StratifiedShuffleSplitJobSendRequestModel

Defined in: [models.ts:2858](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2858)

Request contract for submitting a Stratified Shuffle Split job.

## Properties

### input

> **input**: [`StratifiedShuffleSplitJobSendRequestModel_StratifiedShuffleSplitInputModel`](StratifiedShuffleSplitJobSendRequestModel_StratifiedShuffleSplitInputModel.md)

Defined in: [models.ts:2860](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2860)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:2862](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2862)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:2864](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2864)

Requested server-side execution timeout, in seconds.
