[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SelectFdrJobSendRequestModel\_SelectFdrEvaluationModel

Defined in: models.ts:6856

Select Fdr evaluation configuration supplied in the job request.

## Properties

### random\_state

> **random\_state**: `number`

Defined in: models.ts:6860

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: models.ts:6862

Whether samples are shuffled before splitting.

***

### stratify

> **stratify**: `boolean`

Defined in: models.ts:6864

Whether or how the split is stratified, as specified by this contract.

***

### test\_size

> **test\_size**: `number`

Defined in: models.ts:6858

Requested size or proportion of the test partition.
