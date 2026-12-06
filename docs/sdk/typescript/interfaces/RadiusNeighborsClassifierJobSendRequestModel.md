[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RadiusNeighborsClassifierJobSendRequestModel

Defined in: [models.ts:8296](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8296)

Request contract for submitting a Radius Neighbors Classifier job.

## Properties

### input

> **input**: [`RadiusNeighborsClassifierJobSendRequestModel_RadiusNeighborsClassifierInputModel`](RadiusNeighborsClassifierJobSendRequestModel_RadiusNeighborsClassifierInputModel.md)

Defined in: [models.ts:8298](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8298)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeighborsOutputModel`](ParallelModelNeighborsOutputModel.md)

Defined in: [models.ts:8300](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8300)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:8302](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8302)

Requested server-side execution timeout, in seconds.
