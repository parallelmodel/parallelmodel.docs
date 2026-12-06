[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MiniBatchSparsePCAJobSendRequestModel

Defined in: [models.ts:7673](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7673)

Request contract for submitting a Mini Batch Sparse PCA job.

## Properties

### input

> **input**: [`MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAInputModel`](MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAInputModel.md)

Defined in: [models.ts:7675](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7675)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelDecompositionOutputModel`](ParallelModelDecompositionOutputModel.md)

Defined in: [models.ts:7677](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7677)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:7679](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7679)

Requested server-side execution timeout, in seconds.
