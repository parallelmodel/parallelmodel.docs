[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: NearestCentroidJobSendRequestModel

Defined in: [models.ts:8265](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8265)

Request contract for submitting a Nearest Centroid job.

## Properties

### input

> **input**: [`NearestCentroidJobSendRequestModel_NearestCentroidInputModel`](NearestCentroidJobSendRequestModel_NearestCentroidInputModel.md)

Defined in: [models.ts:8267](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8267)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeighborsOutputModel`](ParallelModelNeighborsOutputModel.md)

Defined in: [models.ts:8269](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8269)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:8271](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8271)

Requested server-side execution timeout, in seconds.
