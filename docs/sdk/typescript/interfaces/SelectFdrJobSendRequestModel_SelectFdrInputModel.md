[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SelectFdrJobSendRequestModel\_SelectFdrInputModel

Defined in: models.ts:6828

Select Fdr input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`SelectFdrJobSendRequestModel_SelectFdrAlgorithmParamsModel`](SelectFdrJobSendRequestModel_SelectFdrAlgorithmParamsModel.md)

Defined in: models.ts:6840

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:6838

Identifier of the dataset generation or loading algorithm.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:6834

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`SelectFdrJobSendRequestModel_SelectFdrEvaluationModel`](SelectFdrJobSendRequestModel_SelectFdrEvaluationModel.md)

Defined in: models.ts:6842

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:6836

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:6832

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:6844

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:6830

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:6846

Name of the target or label column.
