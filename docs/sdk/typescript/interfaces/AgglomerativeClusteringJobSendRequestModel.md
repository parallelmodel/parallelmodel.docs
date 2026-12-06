[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: AgglomerativeClusteringJobSendRequestModel

Defined in: [models.ts:4949](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4949)

Request contract for submitting a Agglomerative Clustering job.

## Properties

### input

> **input**: [`AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringInputModel`](AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringInputModel.md)

Defined in: [models.ts:4951](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4951)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelClusterOutputModel`](ParallelModelClusterOutputModel.md)

Defined in: [models.ts:4953](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4953)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4955](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4955)

Requested server-side execution timeout, in seconds.
