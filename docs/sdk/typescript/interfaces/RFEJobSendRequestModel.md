[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RFEJobSendRequestModel

Defined in: [models.ts:6344](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6344)

Request contract for submitting a RFE job.

## Properties

### input

> **input**: [`RFEJobSendRequestModel_RFEInputModel`](RFEJobSendRequestModel_RFEInputModel.md)

Defined in: [models.ts:6346](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6346)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelFeatureSelectionOutputModel`](ParallelModelFeatureSelectionOutputModel.md)

Defined in: [models.ts:6348](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6348)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:6350](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6350)

Requested server-side execution timeout, in seconds.
