[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: VarianceThresholdJobSendRequestModel\_VarianceThresholdEvaluationModel

Defined in: [models.ts:6795](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6795)

Variance Threshold evaluation configuration supplied in the job request.

## Properties

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:6799](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6799)

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: [models.ts:6801](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6801)

Whether samples are shuffled before splitting.

***

### stratify

> **stratify**: `boolean`

Defined in: [models.ts:6803](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6803)

Whether or how the split is stratified, as specified by this contract.

***

### test\_size

> **test\_size**: `number`

Defined in: [models.ts:6797](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6797)

Requested size or proportion of the test partition.
