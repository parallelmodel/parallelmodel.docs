[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PredictJobSendRequestModel

Defined in: [models.ts:613](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L613)

Request contract for submitting a Predict job.

## Properties

### input

> **input**: [`PredictJobSendRequestModel_PredictInputModel`](PredictJobSendRequestModel_PredictInputModel.md)

Defined in: [models.ts:619](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L619)

Input data and configuration for the operation.

***

### model\_id?

> `optional` **model\_id?**: `string` \| `null`

Defined in: [models.ts:615](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L615)

Identifier of the ParallelModel model that owns the resource.

***

### request\_id?

> `optional` **request\_id?**: `string` \| `null`

Defined in: [models.ts:617](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L617)

Identifier used to correlate an inference request.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:621](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L621)

Requested server-side execution timeout, in seconds.
