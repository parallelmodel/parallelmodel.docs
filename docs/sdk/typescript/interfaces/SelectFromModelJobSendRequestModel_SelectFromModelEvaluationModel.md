[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SelectFromModelJobSendRequestModel\_SelectFromModelEvaluationModel

Defined in: models.ts:6651

Select From Model evaluation configuration supplied in the job request.

## Properties

### random\_state

> **random\_state**: `number`

Defined in: models.ts:6655

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: models.ts:6657

Whether samples are shuffled before splitting.

***

### stratify

> **stratify**: `boolean`

Defined in: models.ts:6659

Whether or how the split is stratified, as specified by this contract.

***

### test\_size

> **test\_size**: `number`

Defined in: models.ts:6653

Requested size or proportion of the test partition.
