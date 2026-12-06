[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: CategoricalNBJobSendRequestModel

Defined in: [models.ts:1756](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1756)

Request contract for submitting a Categorical NB job.

## Properties

### input

> **input**: [`CategoricalNBJobSendRequestModel_CategoricalNBInputModel`](CategoricalNBJobSendRequestModel_CategoricalNBInputModel.md)

Defined in: [models.ts:1758](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1758)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNaiveBayesOutputModel`](ParallelModelNaiveBayesOutputModel.md)

Defined in: [models.ts:1760](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1760)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1762](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1762)

Requested server-side execution timeout, in seconds.
