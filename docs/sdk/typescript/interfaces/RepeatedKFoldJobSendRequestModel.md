[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RepeatedKFoldJobSendRequestModel

Defined in: [models.ts:2895](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2895)

Request contract for submitting a Repeated K Fold job.

## Properties

### input

> **input**: [`RepeatedKFoldJobSendRequestModel_RepeatedKFoldInputModel`](RepeatedKFoldJobSendRequestModel_RepeatedKFoldInputModel.md)

Defined in: [models.ts:2897](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2897)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:2899](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2899)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:2901](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2901)

Requested server-side execution timeout, in seconds.
