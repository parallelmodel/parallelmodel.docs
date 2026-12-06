[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ShuffleSplitJobSendRequestModel

Defined in: [models.ts:3796](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3796)

Request contract for submitting a Shuffle Split job.

## Properties

### input

> **input**: [`ShuffleSplitJobSendRequestModel_ShuffleSplitInputModel`](ShuffleSplitJobSendRequestModel_ShuffleSplitInputModel.md)

Defined in: [models.ts:3798](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3798)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3800](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3800)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3802](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3802)

Requested server-side execution timeout, in seconds.
