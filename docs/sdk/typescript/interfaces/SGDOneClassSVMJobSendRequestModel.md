[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SGDOneClassSVMJobSendRequestModel

Defined in: [models.ts:5711](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5711)

Request contract for submitting a SGD One Class SVM job.

## Properties

### input

> **input**: [`SGDOneClassSVMJobSendRequestModel_SGDOneClassSVMInputModel`](SGDOneClassSVMJobSendRequestModel_SGDOneClassSVMInputModel.md)

Defined in: [models.ts:5713](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5713)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelLinearModelOutputModel`](ParallelModelLinearModelOutputModel.md)

Defined in: [models.ts:5715](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5715)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5717](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5717)

Requested server-side execution timeout, in seconds.
