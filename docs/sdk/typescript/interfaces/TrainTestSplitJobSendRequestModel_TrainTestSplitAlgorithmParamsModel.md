[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: TrainTestSplitJobSendRequestModel\_TrainTestSplitAlgorithmParamsModel

Defined in: models.ts:3224

Train Test Split algorithm params configuration supplied in the job request.

## Properties

### random\_state

> **random\_state**: `number`

Defined in: models.ts:3228

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: models.ts:3230

Whether samples are shuffled before splitting.

***

### stratify

> **stratify**: `boolean`

Defined in: models.ts:3232

Whether or how the split is stratified, as specified by this contract.

***

### test\_size

> **test\_size**: `number`

Defined in: models.ts:3226

Requested size or proportion of the test partition.
