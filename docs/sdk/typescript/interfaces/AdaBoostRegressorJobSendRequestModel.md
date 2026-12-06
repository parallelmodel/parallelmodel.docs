[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: AdaBoostRegressorJobSendRequestModel

Defined in: [models.ts:1348](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1348)

Request contract for submitting a Ada Boost Regressor job.

## Properties

### input

> **input**: [`AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorInputModel`](AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorInputModel.md)

Defined in: [models.ts:1350](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1350)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:1352](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1352)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1354](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1354)

Requested server-side execution timeout, in seconds.
