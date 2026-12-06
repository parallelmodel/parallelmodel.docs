[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GaussianNBJobSendRequestModel

Defined in: [models.ts:1789](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1789)

Request contract for submitting a Gaussian NB job.

## Properties

### input

> **input**: [`GaussianNBJobSendRequestModel_GaussianNBInputModel`](GaussianNBJobSendRequestModel_GaussianNBInputModel.md)

Defined in: [models.ts:1791](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1791)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNaiveBayesOutputModel`](ParallelModelNaiveBayesOutputModel.md)

Defined in: [models.ts:1793](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1793)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1795](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1795)

Requested server-side execution timeout, in seconds.
