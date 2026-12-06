[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PassiveAggressiveClassifierJobSendRequestModel

Defined in: [models.ts:5741](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5741)

Request contract for submitting a Passive Aggressive Classifier job.

## Properties

### input

> **input**: [`PassiveAggressiveClassifierJobSendRequestModel_PassiveAggressiveClassifierInputModel`](PassiveAggressiveClassifierJobSendRequestModel_PassiveAggressiveClassifierInputModel.md)

Defined in: [models.ts:5743](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5743)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelLinearModelOutputModel`](ParallelModelLinearModelOutputModel.md)

Defined in: [models.ts:5745](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5745)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5747](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5747)

Requested server-side execution timeout, in seconds.
