[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ComplementNBJobSendRequestModel

Defined in: [models.ts:1692](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1692)

Request contract for submitting a Complement NB job.

## Properties

### input

> **input**: [`ComplementNBJobSendRequestModel_ComplementNBInputModel`](ComplementNBJobSendRequestModel_ComplementNBInputModel.md)

Defined in: [models.ts:1694](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1694)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNaiveBayesOutputModel`](ParallelModelNaiveBayesOutputModel.md)

Defined in: [models.ts:1696](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1696)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1698](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1698)

Requested server-side execution timeout, in seconds.
