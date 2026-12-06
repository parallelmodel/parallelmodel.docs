[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MiniBatchDictionaryLearningJobSendRequestModel

Defined in: [models.ts:7847](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7847)

Request contract for submitting a Mini Batch Dictionary Learning job.

## Properties

### input

> **input**: [`MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningInputModel`](MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningInputModel.md)

Defined in: [models.ts:7849](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7849)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelDecompositionOutputModel`](ParallelModelDecompositionOutputModel.md)

Defined in: [models.ts:7851](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7851)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:7853](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7853)

Requested server-side execution timeout, in seconds.
