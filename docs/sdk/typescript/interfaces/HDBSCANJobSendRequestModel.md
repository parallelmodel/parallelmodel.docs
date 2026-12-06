[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HDBSCANJobSendRequestModel

Defined in: [models.ts:5184](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5184)

Request contract for submitting a HDBSCAN job.

## Properties

### input

> **input**: [`HDBSCANJobSendRequestModel_HDBSCANInputModel`](HDBSCANJobSendRequestModel_HDBSCANInputModel.md)

Defined in: [models.ts:5186](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5186)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelClusterOutputModel`](ParallelModelClusterOutputModel.md)

Defined in: [models.ts:5188](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5188)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5190](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5190)

Requested server-side execution timeout, in seconds.
