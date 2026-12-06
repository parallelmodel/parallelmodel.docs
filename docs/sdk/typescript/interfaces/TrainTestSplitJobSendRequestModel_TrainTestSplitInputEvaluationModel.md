[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: TrainTestSplitJobSendRequestModel\_TrainTestSplitInputEvaluationModel

Defined in: models.ts:3235

Train Test Split input evaluation configuration supplied in the job request.

## Properties

### random\_state

> **random\_state**: `number`

Defined in: models.ts:3239

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: models.ts:3241

Whether samples are shuffled before splitting.

***

### stratify

> **stratify**: `boolean`

Defined in: models.ts:3243

Whether or how the split is stratified, as specified by this contract.

***

### test\_size

> **test\_size**: `number`

Defined in: models.ts:3237

Requested size or proportion of the test partition.
