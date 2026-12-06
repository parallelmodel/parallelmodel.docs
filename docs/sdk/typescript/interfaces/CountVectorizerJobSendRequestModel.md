[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: CountVectorizerJobSendRequestModel

Defined in: [models.ts:5470](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5470)

Request contract for submitting a Count Vectorizer job.

## Properties

### input

> **input**: [`CountVectorizerJobSendRequestModel_CountVectorizerInputModel`](CountVectorizerJobSendRequestModel_CountVectorizerInputModel.md)

Defined in: [models.ts:5472](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5472)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelFeatureExtractionOutputModel`](ParallelModelFeatureExtractionOutputModel.md)

Defined in: [models.ts:5474](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5474)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5476](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5476)

Requested server-side execution timeout, in seconds.
