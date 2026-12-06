[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GroupShuffleSplitJobSendRequestModel\_GroupShuffleSplitInputModel

Defined in: models.ts:3842

Group Shuffle Split input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`GroupShuffleSplitJobSendRequestModel_GroupShuffleSplitAlgorithmParamsModel`](GroupShuffleSplitJobSendRequestModel_GroupShuffleSplitAlgorithmParamsModel.md)

Defined in: models.ts:3852

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3850

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3856

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3846

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3848

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3858

Whether graph artifacts are requested.

***

### group\_column

> **group\_column**: `string`

Defined in: models.ts:3854

Group column value for this contract.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3844

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3860

Name of the target or label column.
