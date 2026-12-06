[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RandomForestClassifierJobSendRequestModel

Defined in: [models.ts:1309](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1309)

Request contract for submitting a Random Forest Classifier job.

## Properties

### input

> **input**: [`RandomForestClassifierJobSendRequestModel_RandomForestClassifierInputModel`](RandomForestClassifierJobSendRequestModel_RandomForestClassifierInputModel.md)

Defined in: [models.ts:1311](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1311)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:1313](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1313)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1315](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1315)

Requested server-side execution timeout, in seconds.
