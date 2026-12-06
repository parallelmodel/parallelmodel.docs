[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: NormalizeJobSendRequestModel

Defined in: [models.ts:4565](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4565)

Request contract for submitting a Normalize job.

## Properties

### input

> **input**: [`NormalizeJobSendRequestModel_NormalizeInputModel`](NormalizeJobSendRequestModel_NormalizeInputModel.md)

Defined in: [models.ts:4567](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4567)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelPreprocessingOutputModel`](ParallelModelPreprocessingOutputModel.md)

Defined in: [models.ts:4569](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4569)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4571](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4571)

Requested server-side execution timeout, in seconds.
