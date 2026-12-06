[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KernelRidgeJobSendRequestModel

Defined in: [models.ts:180](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L180)

Request contract for submitting a Kernel Ridge job.

## Properties

### input

> **input**: [`KernelRidgeJobSendRequestModel_KernelRidgeInputModel`](KernelRidgeJobSendRequestModel_KernelRidgeInputModel.md)

Defined in: [models.ts:182](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L182)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelKernelRidgeOutputModel`](ParallelModelKernelRidgeOutputModel.md)

Defined in: [models.ts:184](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L184)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:186](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L186)

Requested server-side execution timeout, in seconds.
