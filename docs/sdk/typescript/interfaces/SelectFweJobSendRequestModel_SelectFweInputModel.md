[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SelectFweJobSendRequestModel\_SelectFweInputModel

Defined in: models.ts:6465

Select Fwe input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`SelectFweJobSendRequestModel_SelectFweAlgorithmParamsModel`](SelectFweJobSendRequestModel_SelectFweAlgorithmParamsModel.md)

Defined in: models.ts:6477

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:6475

Identifier of the dataset generation or loading algorithm.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:6471

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`SelectFweJobSendRequestModel_SelectFweEvaluationModel`](SelectFweJobSendRequestModel_SelectFweEvaluationModel.md)

Defined in: models.ts:6479

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:6473

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:6469

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:6481

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:6467

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:6483

Name of the target or label column.
