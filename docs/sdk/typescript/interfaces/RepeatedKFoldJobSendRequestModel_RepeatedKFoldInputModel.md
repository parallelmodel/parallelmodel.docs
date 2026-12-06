[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RepeatedKFoldJobSendRequestModel\_RepeatedKFoldInputModel

Defined in: models.ts:2904

Repeated K Fold input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`RepeatedKFoldJobSendRequestModel_RepeatedKFoldAlgorithmParamsModel`](RepeatedKFoldJobSendRequestModel_RepeatedKFoldAlgorithmParamsModel.md)

Defined in: models.ts:2914

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:2912

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:2916

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:2908

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:2910

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:2918

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:2906

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:2920

Name of the target or label column.
