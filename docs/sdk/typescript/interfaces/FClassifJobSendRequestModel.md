[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: FClassifJobSendRequestModel

Defined in: [models.ts:6867](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6867)

Request contract for submitting a F Classif job.

## Properties

### input

> **input**: [`FClassifJobSendRequestModel_FClassifInputModel`](FClassifJobSendRequestModel_FClassifInputModel.md)

Defined in: [models.ts:6869](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6869)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelFeatureSelectionOutputModel`](ParallelModelFeatureSelectionOutputModel.md)

Defined in: [models.ts:6871](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6871)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:6873](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6873)

Requested server-side execution timeout, in seconds.
