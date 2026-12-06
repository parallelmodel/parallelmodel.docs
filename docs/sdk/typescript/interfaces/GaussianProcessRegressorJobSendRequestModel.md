[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GaussianProcessRegressorJobSendRequestModel

Defined in: models.ts:645

Request contract for submitting a Gaussian Process Regressor job.

## Properties

### input

> **input**: [`GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorInputModel`](GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorInputModel.md)

Defined in: models.ts:647

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelGaussianProcessOutputModel`](ParallelModelGaussianProcessOutputModel.md)

Defined in: models.ts:649

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: models.ts:651

Requested server-side execution timeout, in seconds.
