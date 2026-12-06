[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: FRegressionJobSendRequestModel

Defined in: [models.ts:6408](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6408)

Request contract for submitting a F Regression job.

## Properties

### input

> **input**: [`FRegressionJobSendRequestModel_FRegressionInputModel`](FRegressionJobSendRequestModel_FRegressionInputModel.md)

Defined in: [models.ts:6410](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6410)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelFeatureSelectionOutputModel`](ParallelModelFeatureSelectionOutputModel.md)

Defined in: [models.ts:6412](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6412)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:6414](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6414)

Requested server-side execution timeout, in seconds.
