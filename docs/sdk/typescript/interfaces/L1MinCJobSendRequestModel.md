[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: L1MinCJobSendRequestModel

Defined in: [models.ts:4411](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4411)

Request contract for submitting a L1 Min C job.

## Properties

### input

> **input**: [`L1MinCJobSendRequestModel_L1MinCInputModel`](L1MinCJobSendRequestModel_L1MinCInputModel.md)

Defined in: [models.ts:4413](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4413)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelSvmOutputModel`](ParallelModelSvmOutputModel.md)

Defined in: [models.ts:4415](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4415)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4417](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4417)

Requested server-side execution timeout, in seconds.
