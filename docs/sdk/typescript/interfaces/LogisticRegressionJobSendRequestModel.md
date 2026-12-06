[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LogisticRegressionJobSendRequestModel

Defined in: [models.ts:5589](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5589)

Request contract for submitting a Logistic Regression job.

## Properties

### input

> **input**: [`LogisticRegressionJobSendRequestModel_LogisticRegressionInputModel`](LogisticRegressionJobSendRequestModel_LogisticRegressionInputModel.md)

Defined in: [models.ts:5591](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5591)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelLinearModelOutputModel`](ParallelModelLinearModelOutputModel.md)

Defined in: [models.ts:5593](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5593)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5595](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5595)

Requested server-side execution timeout, in seconds.
