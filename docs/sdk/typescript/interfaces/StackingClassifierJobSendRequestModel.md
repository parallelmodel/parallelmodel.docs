[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StackingClassifierJobSendRequestModel

Defined in: [models.ts:941](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L941)

Request contract for submitting a Stacking Classifier job.

## Properties

### input

> **input**: [`StackingClassifierJobSendRequestModel_StackingClassifierInputModel`](StackingClassifierJobSendRequestModel_StackingClassifierInputModel.md)

Defined in: [models.ts:943](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L943)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:945](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L945)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:947](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L947)

Requested server-side execution timeout, in seconds.
