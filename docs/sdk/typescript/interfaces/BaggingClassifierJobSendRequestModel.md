[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: BaggingClassifierJobSendRequestModel

Defined in: [models.ts:847](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L847)

Request contract for submitting a Bagging Classifier job.

## Properties

### input

> **input**: [`BaggingClassifierJobSendRequestModel_BaggingClassifierInputModel`](BaggingClassifierJobSendRequestModel_BaggingClassifierInputModel.md)

Defined in: [models.ts:849](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L849)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:851](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L851)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:853](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L853)

Requested server-side execution timeout, in seconds.
