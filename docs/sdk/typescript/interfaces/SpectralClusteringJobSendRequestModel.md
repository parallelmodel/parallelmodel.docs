[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SpectralClusteringJobSendRequestModel

Defined in: [models.ts:4907](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4907)

Request contract for submitting a Spectral Clustering job.

## Properties

### input

> **input**: [`SpectralClusteringJobSendRequestModel_SpectralClusteringInputModel`](SpectralClusteringJobSendRequestModel_SpectralClusteringInputModel.md)

Defined in: [models.ts:4909](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4909)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelClusterOutputModel`](ParallelModelClusterOutputModel.md)

Defined in: [models.ts:4911](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4911)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4913](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4913)

Requested server-side execution timeout, in seconds.
