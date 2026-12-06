[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ExtraTreeRegressorJobSendRequestModel

Defined in: [models.ts:495](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L495)

Request contract for submitting a Extra Tree Regressor job.

## Properties

### input

> **input**: [`ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorInputModel`](ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorInputModel.md)

Defined in: [models.ts:497](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L497)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelTreeOutputModel`](ParallelModelTreeOutputModel.md)

Defined in: [models.ts:499](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L499)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:501](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L501)

Requested server-side execution timeout, in seconds.
