[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: NeighborhoodComponentsAnalysisJobSendRequestModel

Defined in: [models.ts:8228](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8228)

Request contract for submitting a Neighborhood Components Analysis job.

## Properties

### input

> **input**: [`NeighborhoodComponentsAnalysisJobSendRequestModel_NeighborhoodComponentsAnalysisInputModel`](NeighborhoodComponentsAnalysisJobSendRequestModel_NeighborhoodComponentsAnalysisInputModel.md)

Defined in: [models.ts:8230](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8230)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeighborsOutputModel`](ParallelModelNeighborsOutputModel.md)

Defined in: [models.ts:8232](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8232)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:8234](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8234)

Requested server-side execution timeout, in seconds.
