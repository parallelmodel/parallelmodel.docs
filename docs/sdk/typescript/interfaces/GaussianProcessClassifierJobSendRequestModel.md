[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GaussianProcessClassifierJobSendRequestModel

Defined in: [models.ts:696](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L696)

Request contract for submitting a Gaussian Process Classifier job.

## Properties

### input

> **input**: [`GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierInputModel`](GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierInputModel.md)

Defined in: [models.ts:698](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L698)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelGaussianProcessOutputModel`](ParallelModelGaussianProcessOutputModel.md)

Defined in: [models.ts:700](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L700)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:702](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L702)

Requested server-side execution timeout, in seconds.
