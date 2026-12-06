[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RandomForestRegressorJobSendRequestModel

Defined in: [models.ts:810](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L810)

Request contract for submitting a Random Forest Regressor job.

## Properties

### input

> **input**: [`RandomForestRegressorJobSendRequestModel_RandomForestRegressorInputModel`](RandomForestRegressorJobSendRequestModel_RandomForestRegressorInputModel.md)

Defined in: [models.ts:812](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L812)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:814](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L814)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:816](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L816)

Requested server-side execution timeout, in seconds.
