[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SelectKBestJobSendRequestModel

Defined in: [models.ts:6712](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6712)

Request contract for submitting a Select K Best job.

## Properties

### input

> **input**: [`SelectKBestJobSendRequestModel_SelectKBestInputModel`](SelectKBestJobSendRequestModel_SelectKBestInputModel.md)

Defined in: [models.ts:6714](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6714)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelFeatureSelectionOutputModel`](ParallelModelFeatureSelectionOutputModel.md)

Defined in: [models.ts:6716](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6716)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:6718](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6718)

Requested server-side execution timeout, in seconds.
