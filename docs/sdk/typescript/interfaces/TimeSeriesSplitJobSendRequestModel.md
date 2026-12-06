[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: TimeSeriesSplitJobSendRequestModel

Defined in: [models.ts:3571](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3571)

Request contract for submitting a Time Series Split job.

## Properties

### input

> **input**: [`TimeSeriesSplitJobSendRequestModel_TimeSeriesSplitInputModel`](TimeSeriesSplitJobSendRequestModel_TimeSeriesSplitInputModel.md)

Defined in: [models.ts:3573](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3573)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3575](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3575)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3577](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3577)

Requested server-side execution timeout, in seconds.
