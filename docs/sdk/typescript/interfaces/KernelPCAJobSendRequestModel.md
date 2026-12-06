[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KernelPCAJobSendRequestModel

Defined in: models.ts:7620

Request contract for submitting a Kernel PCA job.

## Properties

### input

> **input**: [`KernelPCAJobSendRequestModel_KernelPCAInputModel`](KernelPCAJobSendRequestModel_KernelPCAInputModel.md)

Defined in: models.ts:7622

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelDecompositionOutputModel`](ParallelModelDecompositionOutputModel.md)

Defined in: models.ts:7624

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: models.ts:7626

Requested server-side execution timeout, in seconds.
