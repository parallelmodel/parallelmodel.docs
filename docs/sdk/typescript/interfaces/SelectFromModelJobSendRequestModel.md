[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SelectFromModelJobSendRequestModel

Defined in: [models.ts:6600](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6600)

Request contract for submitting a Select From Model job.

## Properties

### input

> **input**: [`SelectFromModelJobSendRequestModel_SelectFromModelInputModel`](SelectFromModelJobSendRequestModel_SelectFromModelInputModel.md)

Defined in: [models.ts:6602](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6602)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelFeatureSelectionOutputModel`](ParallelModelFeatureSelectionOutputModel.md)

Defined in: [models.ts:6604](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6604)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:6606](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6606)

Requested server-side execution timeout, in seconds.
