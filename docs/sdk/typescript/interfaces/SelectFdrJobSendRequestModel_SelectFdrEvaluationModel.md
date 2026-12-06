[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SelectFdrJobSendRequestModel\_SelectFdrEvaluationModel

Defined in: [models.ts:6856](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6856)

Select Fdr evaluation configuration supplied in the job request.

## Properties

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:6860](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6860)

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: [models.ts:6862](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6862)

Whether samples are shuffled before splitting.

***

### stratify

> **stratify**: `boolean`

Defined in: [models.ts:6864](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6864)

Whether or how the split is stratified, as specified by this contract.

***

### test\_size

> **test\_size**: `number`

Defined in: [models.ts:6858](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6858)

Requested size or proportion of the test partition.
