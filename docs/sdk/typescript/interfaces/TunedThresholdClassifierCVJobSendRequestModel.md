[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: TunedThresholdClassifierCVJobSendRequestModel

Defined in: [models.ts:2945](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2945)

Request contract for submitting a Tuned Threshold Classifier CV job.

## Properties

### input

> **input**: [`TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVInputModel`](TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVInputModel.md)

Defined in: [models.ts:2947](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2947)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:2949](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2949)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:2951](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2951)

Requested server-side execution timeout, in seconds.
