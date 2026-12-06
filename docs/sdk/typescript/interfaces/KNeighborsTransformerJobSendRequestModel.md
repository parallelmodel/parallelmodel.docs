[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KNeighborsTransformerJobSendRequestModel

Defined in: [models.ts:8114](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8114)

Request contract for submitting a K Neighbors Transformer job.

## Properties

### input

> **input**: [`KNeighborsTransformerJobSendRequestModel_KNeighborsTransformerInputModel`](KNeighborsTransformerJobSendRequestModel_KNeighborsTransformerInputModel.md)

Defined in: [models.ts:8116](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8116)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeighborsOutputModel`](ParallelModelNeighborsOutputModel.md)

Defined in: [models.ts:8118](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8118)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:8120](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8120)

Requested server-side execution timeout, in seconds.
