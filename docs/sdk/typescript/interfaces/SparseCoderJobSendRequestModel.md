[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SparseCoderJobSendRequestModel

Defined in: [models.ts:7565](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7565)

Request contract for submitting a Sparse Coder job.

## Properties

### input

> **input**: [`SparseCoderJobSendRequestModel_SparseCoderInputModel`](SparseCoderJobSendRequestModel_SparseCoderInputModel.md)

Defined in: [models.ts:7567](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7567)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelDecompositionOutputModel`](ParallelModelDecompositionOutputModel.md)

Defined in: [models.ts:7569](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7569)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:7571](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7571)

Requested server-side execution timeout, in seconds.
