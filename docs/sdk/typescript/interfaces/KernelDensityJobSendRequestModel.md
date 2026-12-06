[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KernelDensityJobSendRequestModel

Defined in: [models.ts:8081](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8081)

Request contract for submitting a Kernel Density job.

## Properties

### input

> **input**: [`KernelDensityJobSendRequestModel_KernelDensityInputModel`](KernelDensityJobSendRequestModel_KernelDensityInputModel.md)

Defined in: [models.ts:8083](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8083)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeighborsOutputModel`](ParallelModelNeighborsOutputModel.md)

Defined in: [models.ts:8085](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8085)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:8087](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8087)

Requested server-side execution timeout, in seconds.
