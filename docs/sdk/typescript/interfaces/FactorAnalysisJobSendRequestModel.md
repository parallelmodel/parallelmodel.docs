[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: FactorAnalysisJobSendRequestModel

Defined in: [models.ts:7406](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7406)

Request contract for submitting a Factor Analysis job.

## Properties

### input

> **input**: [`FactorAnalysisJobSendRequestModel_FactorAnalysisInputModel`](FactorAnalysisJobSendRequestModel_FactorAnalysisInputModel.md)

Defined in: [models.ts:7408](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7408)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelDecompositionOutputModel`](ParallelModelDecompositionOutputModel.md)

Defined in: [models.ts:7410](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7410)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:7412](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7412)

Requested server-side execution timeout, in seconds.
