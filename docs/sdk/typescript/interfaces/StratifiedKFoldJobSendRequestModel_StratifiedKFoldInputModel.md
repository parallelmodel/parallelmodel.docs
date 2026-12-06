[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StratifiedKFoldJobSendRequestModel\_StratifiedKFoldInputModel

Defined in: models.ts:3990

Stratified K Fold input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`StratifiedKFoldJobSendRequestModel_StratifiedKFoldAlgorithmParamsModel`](StratifiedKFoldJobSendRequestModel_StratifiedKFoldAlgorithmParamsModel.md)

Defined in: models.ts:4000

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3998

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:4002

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3994

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3996

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:4004

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3992

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:4006

Name of the target or label column.
