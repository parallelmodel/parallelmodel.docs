[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RandomizedSearchCVJobSendRequestModel\_RandomizedSearchCVInputModel

Defined in: models.ts:3471

Randomized Search CV input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsModel`](RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsModel.md)

Defined in: models.ts:3481

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3479

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3483

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3475

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3477

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3485

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3473

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3487

Name of the target or label column.
