[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KFoldJobSendRequestModel\_KFoldInputModel

Defined in: models.ts:2792

K Fold input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`KFoldJobSendRequestModel_KFoldAlgorithmParamsModel`](KFoldJobSendRequestModel_KFoldAlgorithmParamsModel.md)

Defined in: models.ts:2802

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:2800

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:2804

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:2796

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:2798

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:2806

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:2794

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:2808

Name of the target or label column.
