[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MutualInfoRegressionJobSendRequestModel

Defined in: [models.ts:6248](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6248)

Request contract for submitting a Mutual Info Regression job.

## Properties

### input

> **input**: [`MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionInputModel`](MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionInputModel.md)

Defined in: [models.ts:6250](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6250)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelFeatureSelectionOutputModel`](ParallelModelFeatureSelectionOutputModel.md)

Defined in: [models.ts:6252](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6252)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:6254](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6254)

Requested server-side execution timeout, in seconds.
