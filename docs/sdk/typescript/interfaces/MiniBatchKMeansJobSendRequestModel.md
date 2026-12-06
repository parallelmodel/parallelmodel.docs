[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MiniBatchKMeansJobSendRequestModel

Defined in: [models.ts:5096](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5096)

Request contract for submitting a Mini Batch K Means job.

## Properties

### input

> **input**: [`MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansInputModel`](MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansInputModel.md)

Defined in: [models.ts:5098](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5098)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelClusterOutputModel`](ParallelModelClusterOutputModel.md)

Defined in: [models.ts:5100](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5100)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5102](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5102)

Requested server-side execution timeout, in seconds.
