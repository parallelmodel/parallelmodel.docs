[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RandomizedSearchCVJobSendRequestModel

Defined in: [models.ts:3462](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3462)

Request contract for submitting a Randomized Search CV job.

## Properties

### input

> **input**: [`RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVInputModel`](RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVInputModel.md)

Defined in: [models.ts:3464](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3464)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3466](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3466)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3468](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3468)

Requested server-side execution timeout, in seconds.
