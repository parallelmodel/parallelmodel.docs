[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MiniBatchNMFJobSendRequestModel

Defined in: [models.ts:7192](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7192)

Request contract for submitting a Mini Batch NMF job.

## Properties

### input

> **input**: [`MiniBatchNMFJobSendRequestModel_MiniBatchNMFInputModel`](MiniBatchNMFJobSendRequestModel_MiniBatchNMFInputModel.md)

Defined in: [models.ts:7194](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7194)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelDecompositionOutputModel`](ParallelModelDecompositionOutputModel.md)

Defined in: [models.ts:7196](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7196)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:7198](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7198)

Requested server-side execution timeout, in seconds.
