[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LeaveOneGroupOutJobSendRequestModel\_LeaveOneGroupOutInputModel

Defined in: models.ts:3308

Leave One Group Out input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`LeaveOneGroupOutJobSendRequestModel_LeaveOneGroupOutAlgorithmParamsModel`](LeaveOneGroupOutJobSendRequestModel_LeaveOneGroupOutAlgorithmParamsModel.md)

Defined in: models.ts:3318

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3316

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3322

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3312

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3314

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3324

Whether graph artifacts are requested.

***

### group\_column

> **group\_column**: `string`

Defined in: models.ts:3320

Group column value for this contract.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3310

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3326

Name of the target or label column.
