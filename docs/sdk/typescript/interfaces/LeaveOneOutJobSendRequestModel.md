[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LeaveOneOutJobSendRequestModel

Defined in: [models.ts:3002](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3002)

Request contract for submitting a Leave One Out job.

## Properties

### input

> **input**: [`LeaveOneOutJobSendRequestModel_LeaveOneOutInputModel`](LeaveOneOutJobSendRequestModel_LeaveOneOutInputModel.md)

Defined in: [models.ts:3004](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3004)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3006](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3006)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3008](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3008)

Requested server-side execution timeout, in seconds.
