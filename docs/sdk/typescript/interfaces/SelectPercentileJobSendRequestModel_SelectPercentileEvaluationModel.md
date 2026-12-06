[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SelectPercentileJobSendRequestModel\_SelectPercentileEvaluationModel

Defined in: models.ts:6541

Select Percentile evaluation configuration supplied in the job request.

## Properties

### random\_state

> **random\_state**: `number`

Defined in: models.ts:6545

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: models.ts:6547

Whether samples are shuffled before splitting.

***

### stratify

> **stratify**: `boolean`

Defined in: models.ts:6549

Whether or how the split is stratified, as specified by this contract.

***

### test\_size

> **test\_size**: `number`

Defined in: models.ts:6543

Requested size or proportion of the test partition.
