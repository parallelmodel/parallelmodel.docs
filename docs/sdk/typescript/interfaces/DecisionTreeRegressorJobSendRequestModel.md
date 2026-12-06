[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: DecisionTreeRegressorJobSendRequestModel

Defined in: [models.ts:422](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L422)

Request contract for submitting a Decision Tree Regressor job.

## Properties

### input

> **input**: [`DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorInputModel`](DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorInputModel.md)

Defined in: [models.ts:424](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L424)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelTreeOutputModel`](ParallelModelTreeOutputModel.md)

Defined in: [models.ts:426](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L426)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:428](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L428)

Requested server-side execution timeout, in seconds.
