[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RadiusNeighborsRegressorJobSendRequestModel

Defined in: [models.ts:8180](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8180)

Request contract for submitting a Radius Neighbors Regressor job.

## Properties

### input

> **input**: [`RadiusNeighborsRegressorJobSendRequestModel_RadiusNeighborsRegressorInputModel`](RadiusNeighborsRegressorJobSendRequestModel_RadiusNeighborsRegressorInputModel.md)

Defined in: [models.ts:8182](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8182)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeighborsOutputModel`](ParallelModelNeighborsOutputModel.md)

Defined in: [models.ts:8184](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8184)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:8186](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8186)

Requested server-side execution timeout, in seconds.
