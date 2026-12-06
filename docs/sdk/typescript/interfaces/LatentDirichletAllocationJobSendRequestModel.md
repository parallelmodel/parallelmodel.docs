[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LatentDirichletAllocationJobSendRequestModel

Defined in: [models.ts:7353](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7353)

Request contract for submitting a Latent Dirichlet Allocation job.

## Properties

### input

> **input**: [`LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationInputModel`](LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationInputModel.md)

Defined in: [models.ts:7355](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7355)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelDecompositionOutputModel`](ParallelModelDecompositionOutputModel.md)

Defined in: [models.ts:7357](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7357)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:7359](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7359)

Requested server-side execution timeout, in seconds.
