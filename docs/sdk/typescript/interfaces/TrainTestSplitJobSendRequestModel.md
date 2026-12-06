[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: TrainTestSplitJobSendRequestModel

Defined in: [models.ts:3196](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3196)

Request contract for submitting a Train Test Split job.

## Properties

### input

> **input**: [`TrainTestSplitJobSendRequestModel_TrainTestSplitInputModel`](TrainTestSplitJobSendRequestModel_TrainTestSplitInputModel.md)

Defined in: [models.ts:3198](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3198)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3200](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3200)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3202](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3202)

Requested server-side execution timeout, in seconds.
