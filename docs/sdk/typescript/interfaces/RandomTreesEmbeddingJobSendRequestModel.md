[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RandomTreesEmbeddingJobSendRequestModel

Defined in: [models.ts:1272](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1272)

Request contract for submitting a Random Trees Embedding job.

## Properties

### input

> **input**: [`RandomTreesEmbeddingJobSendRequestModel_RandomTreesEmbeddingInputModel`](RandomTreesEmbeddingJobSendRequestModel_RandomTreesEmbeddingInputModel.md)

Defined in: [models.ts:1274](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1274)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:1276](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1276)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1278](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1278)

Requested server-side execution timeout, in seconds.
