[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GaussianRandomProjectionJobSendRequestModel

Defined in: [models.ts:7950](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7950)

Request contract for submitting a Gaussian Random Projection job.

## Properties

### input

> **input**: [`GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionInputModel`](GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionInputModel.md)

Defined in: [models.ts:7952](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7952)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelRandomProjectionOutputModel`](ParallelModelRandomProjectionOutputModel.md)

Defined in: [models.ts:7954](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7954)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:7956](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7956)

Requested server-side execution timeout, in seconds.
