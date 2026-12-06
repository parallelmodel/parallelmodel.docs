[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RadiusNeighborsTransformerJobSendRequestModel

Defined in: [models.ts:8147](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8147)

Request contract for submitting a Radius Neighbors Transformer job.

## Properties

### input

> **input**: [`RadiusNeighborsTransformerJobSendRequestModel_RadiusNeighborsTransformerInputModel`](RadiusNeighborsTransformerJobSendRequestModel_RadiusNeighborsTransformerInputModel.md)

Defined in: [models.ts:8149](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8149)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeighborsOutputModel`](ParallelModelNeighborsOutputModel.md)

Defined in: [models.ts:8151](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8151)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:8153](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8153)

Requested server-side execution timeout, in seconds.
