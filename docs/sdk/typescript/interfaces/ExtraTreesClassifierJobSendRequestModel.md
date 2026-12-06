[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ExtraTreesClassifierJobSendRequestModel

Defined in: [models.ts:1620](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1620)

Request contract for submitting a Extra Trees Classifier job.

## Properties

### input

> **input**: [`ExtraTreesClassifierJobSendRequestModel_ExtraTreesClassifierInputModel`](ExtraTreesClassifierJobSendRequestModel_ExtraTreesClassifierInputModel.md)

Defined in: [models.ts:1622](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1622)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:1624](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1624)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1626](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1626)

Requested server-side execution timeout, in seconds.
