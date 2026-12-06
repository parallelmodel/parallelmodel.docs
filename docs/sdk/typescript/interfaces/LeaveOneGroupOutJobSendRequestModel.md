[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LeaveOneGroupOutJobSendRequestModel

Defined in: [models.ts:3299](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3299)

Request contract for submitting a Leave One Group Out job.

## Properties

### input

> **input**: [`LeaveOneGroupOutJobSendRequestModel_LeaveOneGroupOutInputModel`](LeaveOneGroupOutJobSendRequestModel_LeaveOneGroupOutInputModel.md)

Defined in: [models.ts:3301](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3301)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3303](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3303)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3305](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3305)

Requested server-side execution timeout, in seconds.
