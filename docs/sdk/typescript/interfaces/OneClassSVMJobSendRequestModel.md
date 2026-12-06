[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: OneClassSVMJobSendRequestModel

Defined in: [models.ts:4254](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4254)

Request contract for submitting a One Class SVM job.

## Properties

### input

> **input**: [`OneClassSVMJobSendRequestModel_OneClassSVMInputModel`](OneClassSVMJobSendRequestModel_OneClassSVMInputModel.md)

Defined in: [models.ts:4256](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4256)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelSvmOutputModel`](ParallelModelSvmOutputModel.md)

Defined in: [models.ts:4258](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4258)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4260](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4260)

Requested server-side execution timeout, in seconds.
