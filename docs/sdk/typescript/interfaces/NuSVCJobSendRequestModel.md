[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: NuSVCJobSendRequestModel

Defined in: [models.ts:4383](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4383)

Request contract for submitting a Nu SVC job.

## Properties

### input

> **input**: [`NuSVCJobSendRequestModel_NuSVCInputModel`](NuSVCJobSendRequestModel_NuSVCInputModel.md)

Defined in: [models.ts:4385](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4385)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelSvmOutputModel`](ParallelModelSvmOutputModel.md)

Defined in: [models.ts:4387](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4387)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4389](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4389)

Requested server-side execution timeout, in seconds.
