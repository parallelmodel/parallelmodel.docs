[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MissingIndicatorJobSendRequestModel

Defined in: [models.ts:6070](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6070)

Request contract for submitting a Missing Indicator job.

## Properties

### input

> **input**: [`MissingIndicatorJobSendRequestModel_MissingIndicatorInputModel`](MissingIndicatorJobSendRequestModel_MissingIndicatorInputModel.md)

Defined in: [models.ts:6072](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6072)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelImputeOutputModel`](ParallelModelImputeOutputModel.md)

Defined in: [models.ts:6074](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6074)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:6076](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6076)

Requested server-side execution timeout, in seconds.
