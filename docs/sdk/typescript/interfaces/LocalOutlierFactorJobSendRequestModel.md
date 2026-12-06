[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LocalOutlierFactorJobSendRequestModel

Defined in: [models.ts:8048](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8048)

Request contract for submitting a Local Outlier Factor job.

## Properties

### input

> **input**: [`LocalOutlierFactorJobSendRequestModel_LocalOutlierFactorInputModel`](LocalOutlierFactorJobSendRequestModel_LocalOutlierFactorInputModel.md)

Defined in: [models.ts:8050](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8050)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeighborsOutputModel`](ParallelModelNeighborsOutputModel.md)

Defined in: [models.ts:8052](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8052)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:8054](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8054)

Requested server-side execution timeout, in seconds.
