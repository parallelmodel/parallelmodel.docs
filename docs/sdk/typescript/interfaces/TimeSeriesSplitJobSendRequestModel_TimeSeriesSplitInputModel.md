[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: TimeSeriesSplitJobSendRequestModel\_TimeSeriesSplitInputModel

Defined in: models.ts:3580

Time Series Split input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`TimeSeriesSplitJobSendRequestModel_TimeSeriesSplitAlgorithmParamsModel`](TimeSeriesSplitJobSendRequestModel_TimeSeriesSplitAlgorithmParamsModel.md)

Defined in: models.ts:3590

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3588

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3592

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3584

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3586

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3594

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3582

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3596

Name of the target or label column.
