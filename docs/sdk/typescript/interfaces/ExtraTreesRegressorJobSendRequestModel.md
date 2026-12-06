[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ExtraTreesRegressorJobSendRequestModel

Defined in: [models.ts:1487](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1487)

Request contract for submitting a Extra Trees Regressor job.

## Properties

### input

> **input**: [`ExtraTreesRegressorJobSendRequestModel_ExtraTreesRegressorInputModel`](ExtraTreesRegressorJobSendRequestModel_ExtraTreesRegressorInputModel.md)

Defined in: [models.ts:1489](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1489)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:1491](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1491)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1493](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1493)

Requested server-side execution timeout, in seconds.
