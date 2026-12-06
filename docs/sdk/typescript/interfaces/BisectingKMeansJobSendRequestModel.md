[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: BisectingKMeansJobSendRequestModel

Defined in: [models.ts:5274](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5274)

Request contract for submitting a Bisecting K Means job.

## Properties

### input

> **input**: [`BisectingKMeansJobSendRequestModel_BisectingKMeansInputModel`](BisectingKMeansJobSendRequestModel_BisectingKMeansInputModel.md)

Defined in: [models.ts:5276](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5276)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelClusterOutputModel`](ParallelModelClusterOutputModel.md)

Defined in: [models.ts:5278](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5278)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5280](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5280)

Requested server-side execution timeout, in seconds.
