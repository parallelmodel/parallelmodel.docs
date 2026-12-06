[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SparsePCAJobSendRequestModel

Defined in: [models.ts:7794](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7794)

Request contract for submitting a Sparse PCA job.

## Properties

### input

> **input**: [`SparsePCAJobSendRequestModel_SparsePCAInputModel`](SparsePCAJobSendRequestModel_SparsePCAInputModel.md)

Defined in: [models.ts:7796](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7796)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelDecompositionOutputModel`](ParallelModelDecompositionOutputModel.md)

Defined in: [models.ts:7798](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7798)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:7800](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7800)

Requested server-side execution timeout, in seconds.
