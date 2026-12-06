[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HalvingGridSearchCVJobSendRequestModel

Defined in: [models.ts:3872](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3872)

Request contract for submitting a Halving Grid Search CV job.

## Properties

### input

> **input**: [`HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVInputModel`](HalvingGridSearchCVJobSendRequestModel_HalvingGridSearchCVInputModel.md)

Defined in: [models.ts:3874](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3874)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3876](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3876)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3878](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3878)

Requested server-side execution timeout, in seconds.
