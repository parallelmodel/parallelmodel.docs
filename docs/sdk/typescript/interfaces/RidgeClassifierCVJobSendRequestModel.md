[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RidgeClassifierCVJobSendRequestModel

Defined in: [models.ts:5514](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5514)

Request contract for submitting a Ridge Classifier CV job.

## Properties

### input

> **input**: [`RidgeClassifierCVJobSendRequestModel_RidgeClassifierCVInputModel`](RidgeClassifierCVJobSendRequestModel_RidgeClassifierCVInputModel.md)

Defined in: [models.ts:5516](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5516)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelLinearModelOutputModel`](ParallelModelLinearModelOutputModel.md)

Defined in: [models.ts:5518](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5518)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5520](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5520)

Requested server-side execution timeout, in seconds.
