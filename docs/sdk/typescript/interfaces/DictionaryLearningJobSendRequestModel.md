[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: DictionaryLearningJobSendRequestModel

Defined in: [models.ts:7298](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7298)

Request contract for submitting a Dictionary Learning job.

## Properties

### input

> **input**: [`DictionaryLearningJobSendRequestModel_DictionaryLearningInputModel`](DictionaryLearningJobSendRequestModel_DictionaryLearningInputModel.md)

Defined in: [models.ts:7300](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7300)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelDecompositionOutputModel`](ParallelModelDecompositionOutputModel.md)

Defined in: [models.ts:7302](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7302)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:7304](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7304)

Requested server-side execution timeout, in seconds.
