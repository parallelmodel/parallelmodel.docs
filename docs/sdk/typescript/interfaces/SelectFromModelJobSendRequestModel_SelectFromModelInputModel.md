[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SelectFromModelJobSendRequestModel\_SelectFromModelInputModel

Defined in: models.ts:6609

Select From Model input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`SelectFromModelJobSendRequestModel_SelectFromModelAlgorithmParamsModel`](SelectFromModelJobSendRequestModel_SelectFromModelAlgorithmParamsModel.md)

Defined in: models.ts:6621

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:6619

Identifier of the dataset generation or loading algorithm.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:6615

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`SelectFromModelJobSendRequestModel_SelectFromModelEvaluationModel`](SelectFromModelJobSendRequestModel_SelectFromModelEvaluationModel.md)

Defined in: models.ts:6623

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:6617

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:6613

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:6625

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:6611

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:6627

Name of the target or label column.
