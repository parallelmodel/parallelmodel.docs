[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MultinomialNBJobSendRequestModel

Defined in: [models.ts:1725](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1725)

Request contract for submitting a Multinomial NB job.

## Properties

### input

> **input**: [`MultinomialNBJobSendRequestModel_MultinomialNBInputModel`](MultinomialNBJobSendRequestModel_MultinomialNBInputModel.md)

Defined in: [models.ts:1727](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1727)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNaiveBayesOutputModel`](ParallelModelNaiveBayesOutputModel.md)

Defined in: [models.ts:1729](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1729)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1731](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1731)

Requested server-side execution timeout, in seconds.
