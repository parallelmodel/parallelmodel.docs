[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: IncrementalPCAJobSendRequestModel

Defined in: [models.ts:7512](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7512)

Request contract for submitting a Incremental PCA job.

## Properties

### input

> **input**: [`IncrementalPCAJobSendRequestModel_IncrementalPCAInputModel`](IncrementalPCAJobSendRequestModel_IncrementalPCAInputModel.md)

Defined in: [models.ts:7514](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7514)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelDecompositionOutputModel`](ParallelModelDecompositionOutputModel.md)

Defined in: [models.ts:7516](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7516)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:7518](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7518)

Requested server-side execution timeout, in seconds.
