[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SparseRandomProjectionJobSendRequestModel

Defined in: [models.ts:7900](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7900)

Request contract for submitting a Sparse Random Projection job.

## Properties

### input

> **input**: [`SparseRandomProjectionJobSendRequestModel_SparseRandomProjectionInputModel`](SparseRandomProjectionJobSendRequestModel_SparseRandomProjectionInputModel.md)

Defined in: [models.ts:7902](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7902)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelRandomProjectionOutputModel`](ParallelModelRandomProjectionOutputModel.md)

Defined in: [models.ts:7904](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7904)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:7906](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7906)

Requested server-side execution timeout, in seconds.
