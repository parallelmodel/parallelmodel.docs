[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: AdaBoostClassifierJobSendRequestModel

Defined in: [models.ts:1567](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1567)

Request contract for submitting a Ada Boost Classifier job.

## Properties

### input

> **input**: [`AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierInputModel`](AdaBoostClassifierJobSendRequestModel_AdaBoostClassifierInputModel.md)

Defined in: [models.ts:1569](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1569)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:1571](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1571)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1573](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1573)

Requested server-side execution timeout, in seconds.
