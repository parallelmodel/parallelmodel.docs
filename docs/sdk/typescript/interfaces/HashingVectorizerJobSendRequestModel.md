[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HashingVectorizerJobSendRequestModel

Defined in: [models.ts:5426](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5426)

Request contract for submitting a Hashing Vectorizer job.

## Properties

### input

> **input**: [`HashingVectorizerJobSendRequestModel_HashingVectorizerInputModel`](HashingVectorizerJobSendRequestModel_HashingVectorizerInputModel.md)

Defined in: [models.ts:5428](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5428)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelFeatureExtractionOutputModel`](ParallelModelFeatureExtractionOutputModel.md)

Defined in: [models.ts:5430](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5430)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5432](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5432)

Requested server-side execution timeout, in seconds.
