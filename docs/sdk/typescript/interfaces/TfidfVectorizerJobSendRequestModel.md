[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: TfidfVectorizerJobSendRequestModel

Defined in: [models.ts:5318](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5318)

Request contract for submitting a Tfidf Vectorizer job.

## Properties

### input

> **input**: [`TfidfVectorizerJobSendRequestModel_TfidfVectorizerInputModel`](TfidfVectorizerJobSendRequestModel_TfidfVectorizerInputModel.md)

Defined in: [models.ts:5320](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5320)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelFeatureExtractionOutputModel`](ParallelModelFeatureExtractionOutputModel.md)

Defined in: [models.ts:5322](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5322)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5324](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5324)

Requested server-side execution timeout, in seconds.
