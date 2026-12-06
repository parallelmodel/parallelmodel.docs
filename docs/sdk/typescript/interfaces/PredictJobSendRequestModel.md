[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PredictJobSendRequestModel

Defined in: models.ts:613

Request contract for submitting a Predict job.

## Properties

### input

> **input**: [`PredictJobSendRequestModel_PredictInputModel`](PredictJobSendRequestModel_PredictInputModel.md)

Defined in: models.ts:619

Input data and configuration for the operation.

***

### model\_id?

> `optional` **model\_id?**: `string` \| `null`

Defined in: models.ts:615

Identifier of the ParallelModel model that owns the resource.

***

### request\_id?

> `optional` **request\_id?**: `string` \| `null`

Defined in: models.ts:617

Identifier used to correlate an inference request.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: models.ts:621

Requested server-side execution timeout, in seconds.
