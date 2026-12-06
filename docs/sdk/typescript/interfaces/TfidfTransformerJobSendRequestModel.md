[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: TfidfTransformerJobSendRequestModel

Defined in: [models.ts:5362](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5362)

Request contract for submitting a Tfidf Transformer job.

## Properties

### input

> **input**: [`TfidfTransformerJobSendRequestModel_TfidfTransformerInputModel`](TfidfTransformerJobSendRequestModel_TfidfTransformerInputModel.md)

Defined in: [models.ts:5364](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5364)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelFeatureExtractionOutputModel`](ParallelModelFeatureExtractionOutputModel.md)

Defined in: [models.ts:5366](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5366)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5368](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5368)

Requested server-side execution timeout, in seconds.
