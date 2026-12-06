[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KBinsDiscretizerJobSendRequestModel

Defined in: [models.ts:4780](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4780)

Request contract for submitting a K Bins Discretizer job.

## Properties

### input

> **input**: [`KBinsDiscretizerJobSendRequestModel_KBinsDiscretizerInputModel`](KBinsDiscretizerJobSendRequestModel_KBinsDiscretizerInputModel.md)

Defined in: [models.ts:4782](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4782)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelPreprocessingOutputModel`](ParallelModelPreprocessingOutputModel.md)

Defined in: [models.ts:4784](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4784)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4786](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4786)

Requested server-side execution timeout, in seconds.
