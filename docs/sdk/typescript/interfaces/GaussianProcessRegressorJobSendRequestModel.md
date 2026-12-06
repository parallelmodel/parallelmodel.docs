[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GaussianProcessRegressorJobSendRequestModel

Defined in: [models.ts:645](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L645)

Request contract for submitting a Gaussian Process Regressor job.

## Properties

### input

> **input**: [`GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorInputModel`](GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorInputModel.md)

Defined in: [models.ts:647](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L647)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelGaussianProcessOutputModel`](ParallelModelGaussianProcessOutputModel.md)

Defined in: [models.ts:649](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L649)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:651](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L651)

Requested server-side execution timeout, in seconds.
