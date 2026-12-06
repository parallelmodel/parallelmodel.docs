[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LearningCurveJobSendRequestModel

Defined in: [models.ts:3637](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3637)

Request contract for submitting a Learning Curve job.

## Properties

### input

> **input**: [`LearningCurveJobSendRequestModel_LearningCurveInputModel`](LearningCurveJobSendRequestModel_LearningCurveInputModel.md)

Defined in: [models.ts:3639](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3639)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3641](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3641)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3643](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3643)

Requested server-side execution timeout, in seconds.
