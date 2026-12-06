[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RFEJobSendRequestModel\_RFEEvaluationModel

Defined in: [models.ts:6397](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6397)

RFE evaluation configuration supplied in the job request.

## Properties

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:6401](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6401)

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: [models.ts:6403](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6403)

Whether samples are shuffled before splitting.

***

### stratify

> **stratify**: `boolean`

Defined in: [models.ts:6405](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6405)

Whether or how the split is stratified, as specified by this contract.

***

### test\_size

> **test\_size**: `number`

Defined in: [models.ts:6399](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6399)

Requested size or proportion of the test partition.
