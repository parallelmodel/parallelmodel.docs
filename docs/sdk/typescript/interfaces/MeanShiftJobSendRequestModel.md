[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MeanShiftJobSendRequestModel

Defined in: [models.ts:4815](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4815)

Request contract for submitting a Mean Shift job.

## Properties

### input

> **input**: [`MeanShiftJobSendRequestModel_MeanShiftInputModel`](MeanShiftJobSendRequestModel_MeanShiftInputModel.md)

Defined in: [models.ts:4817](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4817)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelClusterOutputModel`](ParallelModelClusterOutputModel.md)

Defined in: [models.ts:4819](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4819)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4821](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4821)

Requested server-side execution timeout, in seconds.
