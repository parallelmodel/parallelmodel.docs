[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: OPTICSJobSendRequestModel

Defined in: [models.ts:4861](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4861)

Request contract for submitting a OPTICS job.

## Properties

### input

> **input**: [`OPTICSJobSendRequestModel_OPTICSInputModel`](OPTICSJobSendRequestModel_OPTICSInputModel.md)

Defined in: [models.ts:4863](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4863)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelClusterOutputModel`](ParallelModelClusterOutputModel.md)

Defined in: [models.ts:4865](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4865)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4867](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4867)

Requested server-side execution timeout, in seconds.
