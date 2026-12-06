[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SelectFweJobSendRequestModel\_SelectFweEvaluationModel

Defined in: [models.ts:6493](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6493)

Select Fwe evaluation configuration supplied in the job request.

## Properties

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:6497](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6497)

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: [models.ts:6499](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6499)

Whether samples are shuffled before splitting.

***

### stratify

> **stratify**: `boolean`

Defined in: [models.ts:6501](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6501)

Whether or how the split is stratified, as specified by this contract.

***

### test\_size

> **test\_size**: `number`

Defined in: [models.ts:6495](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6495)

Requested size or proportion of the test partition.
