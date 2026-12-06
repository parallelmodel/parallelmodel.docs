[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KernelPCAJobSendRequestModel

Defined in: [models.ts:7620](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7620)

Request contract for submitting a Kernel PCA job.

## Properties

### input

> **input**: [`KernelPCAJobSendRequestModel_KernelPCAInputModel`](KernelPCAJobSendRequestModel_KernelPCAInputModel.md)

Defined in: [models.ts:7622](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7622)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelDecompositionOutputModel`](ParallelModelDecompositionOutputModel.md)

Defined in: [models.ts:7624](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7624)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:7626](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7626)

Requested server-side execution timeout, in seconds.
