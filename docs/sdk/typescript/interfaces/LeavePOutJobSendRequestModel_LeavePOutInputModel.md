[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LeavePOutJobSendRequestModel\_LeavePOutInputModel

Defined in: models.ts:3042

Leave P Out input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`LeavePOutJobSendRequestModel_LeavePOutAlgorithmParamsModel`](LeavePOutJobSendRequestModel_LeavePOutAlgorithmParamsModel.md)

Defined in: models.ts:3052

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3050

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3054

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3046

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3048

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3056

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3044

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3058

Name of the target or label column.
