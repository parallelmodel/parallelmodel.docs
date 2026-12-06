[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LinearSVCJobSendRequestModel

Defined in: [models.ts:4198](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4198)

Request contract for submitting a Linear SVC job.

## Properties

### input

> **input**: [`LinearSVCJobSendRequestModel_LinearSVCInputModel`](LinearSVCJobSendRequestModel_LinearSVCInputModel.md)

Defined in: [models.ts:4200](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4200)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelSvmOutputModel`](ParallelModelSvmOutputModel.md)

Defined in: [models.ts:4202](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4202)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4204](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4204)

Requested server-side execution timeout, in seconds.
