[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LogisticRegressionCVJobSendRequestModel

Defined in: [models.ts:5649](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5649)

Request contract for submitting a Logistic Regression CV job.

## Properties

### input

> **input**: [`LogisticRegressionCVJobSendRequestModel_LogisticRegressionCVInputModel`](LogisticRegressionCVJobSendRequestModel_LogisticRegressionCVInputModel.md)

Defined in: [models.ts:5651](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5651)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelLinearModelOutputModel`](ParallelModelLinearModelOutputModel.md)

Defined in: [models.ts:5653](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5653)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5655](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5655)

Requested server-side execution timeout, in seconds.
