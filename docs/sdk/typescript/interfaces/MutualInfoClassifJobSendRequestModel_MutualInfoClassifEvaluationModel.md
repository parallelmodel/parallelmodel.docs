[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MutualInfoClassifJobSendRequestModel\_MutualInfoClassifEvaluationModel

Defined in: [models.ts:6589](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6589)

Mutual Info Classif evaluation configuration supplied in the job request.

## Properties

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:6593](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6593)

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: [models.ts:6595](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6595)

Whether samples are shuffled before splitting.

***

### stratify

> **stratify**: `boolean`

Defined in: [models.ts:6597](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6597)

Whether or how the split is stratified, as specified by this contract.

***

### test\_size

> **test\_size**: `number`

Defined in: [models.ts:6591](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6591)

Requested size or proportion of the test partition.
