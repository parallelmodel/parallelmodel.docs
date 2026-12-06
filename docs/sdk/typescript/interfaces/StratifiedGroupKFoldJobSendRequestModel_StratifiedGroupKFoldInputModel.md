[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StratifiedGroupKFoldJobSendRequestModel\_StratifiedGroupKFoldInputModel

Defined in: models.ts:4117

Stratified Group K Fold input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`StratifiedGroupKFoldJobSendRequestModel_StratifiedGroupKFoldAlgorithmParamsModel`](StratifiedGroupKFoldJobSendRequestModel_StratifiedGroupKFoldAlgorithmParamsModel.md)

Defined in: models.ts:4127

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:4125

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:4131

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:4121

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:4123

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:4133

Whether graph artifacts are requested.

***

### group\_column

> **group\_column**: `string`

Defined in: models.ts:4129

Group column value for this contract.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:4119

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:4135

Name of the target or label column.
