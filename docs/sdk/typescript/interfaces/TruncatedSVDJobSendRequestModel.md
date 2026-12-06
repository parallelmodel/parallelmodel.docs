[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: TruncatedSVDJobSendRequestModel

Defined in: [models.ts:7726](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7726)

Request contract for submitting a Truncated SVD job.

## Properties

### input

> **input**: [`TruncatedSVDJobSendRequestModel_TruncatedSVDInputModel`](TruncatedSVDJobSendRequestModel_TruncatedSVDInputModel.md)

Defined in: [models.ts:7728](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7728)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelDecompositionOutputModel`](ParallelModelDecompositionOutputModel.md)

Defined in: [models.ts:7730](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7730)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:7732](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7732)

Requested server-side execution timeout, in seconds.
