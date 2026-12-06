[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LeavePGroupsOutJobSendRequestModel\_LeavePGroupsOutInputModel

Defined in: models.ts:3436

Leave P Groups Out input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`LeavePGroupsOutJobSendRequestModel_LeavePGroupsOutAlgorithmParamsModel`](LeavePGroupsOutJobSendRequestModel_LeavePGroupsOutAlgorithmParamsModel.md)

Defined in: models.ts:3446

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3444

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3450

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3440

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3442

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3452

Whether graph artifacts are requested.

***

### group\_column

> **group\_column**: `string`

Defined in: models.ts:3448

Group column value for this contract.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3438

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3454

Name of the target or label column.
