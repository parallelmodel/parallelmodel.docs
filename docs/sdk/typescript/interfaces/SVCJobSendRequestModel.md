[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SVCJobSendRequestModel

Defined in: [models.ts:4355](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4355)

Request contract for submitting a SVC job.

## Properties

### input

> **input**: [`SVCJobSendRequestModel_SVCInputModel`](SVCJobSendRequestModel_SVCInputModel.md)

Defined in: [models.ts:4357](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4357)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelSvmOutputModel`](ParallelModelSvmOutputModel.md)

Defined in: [models.ts:4359](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4359)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4361](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4361)

Requested server-side execution timeout, in seconds.
