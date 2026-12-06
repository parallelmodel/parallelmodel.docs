[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SelectFprJobSendRequestModel\_SelectFprEvaluationModel

Defined in: models.ts:7084

Select Fpr evaluation configuration supplied in the job request.

## Properties

### random\_state

> **random\_state**: `number`

Defined in: models.ts:7088

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: models.ts:7090

Whether samples are shuffled before splitting.

***

### stratify

> **stratify**: `boolean`

Defined in: models.ts:7092

Whether or how the split is stratified, as specified by this contract.

***

### test\_size

> **test\_size**: `number`

Defined in: models.ts:7086

Requested size or proportion of the test partition.
