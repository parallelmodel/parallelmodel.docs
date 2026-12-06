[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KNeighborsRegressorJobSendRequestModel

Defined in: [models.ts:8013](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8013)

Request contract for submitting a K Neighbors Regressor job.

## Properties

### input

> **input**: [`KNeighborsRegressorJobSendRequestModel_KNeighborsRegressorInputModel`](KNeighborsRegressorJobSendRequestModel_KNeighborsRegressorInputModel.md)

Defined in: [models.ts:8015](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8015)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeighborsOutputModel`](ParallelModelNeighborsOutputModel.md)

Defined in: [models.ts:8017](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8017)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:8019](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8019)

Requested server-side execution timeout, in seconds.
