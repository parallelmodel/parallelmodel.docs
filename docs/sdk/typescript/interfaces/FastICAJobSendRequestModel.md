[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: FastICAJobSendRequestModel

Defined in: [models.ts:7245](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7245)

Request contract for submitting a Fast ICA job.

## Properties

### input

> **input**: [`FastICAJobSendRequestModel_FastICAInputModel`](FastICAJobSendRequestModel_FastICAInputModel.md)

Defined in: [models.ts:7247](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7247)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelDecompositionOutputModel`](ParallelModelDecompositionOutputModel.md)

Defined in: [models.ts:7249](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7249)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:7251](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7251)

Requested server-side execution timeout, in seconds.
