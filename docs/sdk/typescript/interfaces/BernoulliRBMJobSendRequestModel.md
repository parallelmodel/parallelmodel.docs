[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: BernoulliRBMJobSendRequestModel

Defined in: [models.ts:286](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L286)

Request contract for submitting a Bernoulli RBM job.

## Properties

### input

> **input**: [`BernoulliRBMJobSendRequestModel_BernoulliRBMInputModel`](BernoulliRBMJobSendRequestModel_BernoulliRBMInputModel.md)

Defined in: [models.ts:288](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L288)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeuralNetworkOutputModel`](ParallelModelNeuralNetworkOutputModel.md)

Defined in: [models.ts:290](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L290)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:292](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L292)

Requested server-side execution timeout, in seconds.
