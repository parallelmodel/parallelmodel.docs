[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: BernoulliNBJobSendRequestModel

Defined in: [models.ts:1659](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1659)

Request contract for submitting a Bernoulli NB job.

## Properties

### input

> **input**: [`BernoulliNBJobSendRequestModel_BernoulliNBInputModel`](BernoulliNBJobSendRequestModel_BernoulliNBInputModel.md)

Defined in: [models.ts:1661](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1661)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNaiveBayesOutputModel`](ParallelModelNaiveBayesOutputModel.md)

Defined in: [models.ts:1663](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1663)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1665](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1665)

Requested server-side execution timeout, in seconds.
