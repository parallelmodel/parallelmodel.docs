[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HalvingRandomSearchCVJobSendRequestModel

Defined in: [models.ts:3066](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3066)

Request contract for submitting a Halving Random Search CV job.

## Properties

### input

> **input**: [`HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVInputModel`](HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVInputModel.md)

Defined in: [models.ts:3068](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3068)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3070](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3070)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3072](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3072)

Requested server-side execution timeout, in seconds.
