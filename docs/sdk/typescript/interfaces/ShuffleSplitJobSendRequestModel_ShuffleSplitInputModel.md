[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ShuffleSplitJobSendRequestModel\_ShuffleSplitInputModel

Defined in: models.ts:3805

Shuffle Split input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`ShuffleSplitJobSendRequestModel_ShuffleSplitAlgorithmParamsModel`](ShuffleSplitJobSendRequestModel_ShuffleSplitAlgorithmParamsModel.md)

Defined in: models.ts:3815

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3813

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3817

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3809

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3811

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3819

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3807

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3821

Name of the target or label column.
