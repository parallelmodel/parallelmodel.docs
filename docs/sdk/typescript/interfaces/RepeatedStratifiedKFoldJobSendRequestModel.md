[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RepeatedStratifiedKFoldJobSendRequestModel

Defined in: [models.ts:4018](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4018)

Request contract for submitting a Repeated Stratified K Fold job.

## Properties

### input

> **input**: [`RepeatedStratifiedKFoldJobSendRequestModel_RepeatedStratifiedKFoldInputModel`](RepeatedStratifiedKFoldJobSendRequestModel_RepeatedStratifiedKFoldInputModel.md)

Defined in: [models.ts:4020](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4020)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:4022](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4022)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4024](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4024)

Requested server-side execution timeout, in seconds.
