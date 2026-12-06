[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LinearSVRJobSendRequestModel

Defined in: [models.ts:4297](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4297)

Request contract for submitting a Linear SVR job.

## Properties

### input

> **input**: [`LinearSVRJobSendRequestModel_LinearSVRInputModel`](LinearSVRJobSendRequestModel_LinearSVRInputModel.md)

Defined in: [models.ts:4299](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4299)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelSvmOutputModel`](ParallelModelSvmOutputModel.md)

Defined in: [models.ts:4301](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4301)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4303](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4303)

Requested server-side execution timeout, in seconds.
