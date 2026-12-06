[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SGDClassifierJobSendRequestModel

Defined in: [models.ts:5559](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5559)

Request contract for submitting a SGD Classifier job.

## Properties

### input

> **input**: [`SGDClassifierJobSendRequestModel_SGDClassifierInputModel`](SGDClassifierJobSendRequestModel_SGDClassifierInputModel.md)

Defined in: [models.ts:5561](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5561)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelLinearModelOutputModel`](ParallelModelLinearModelOutputModel.md)

Defined in: [models.ts:5563](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5563)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5565](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5565)

Requested server-side execution timeout, in seconds.
