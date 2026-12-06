[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: FClassifJobSendRequestModel\_FClassifInputModel

Defined in: models.ts:6876

F Classif input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`FClassifJobSendRequestModel_FClassifAlgorithmParamsModel`](FClassifJobSendRequestModel_FClassifAlgorithmParamsModel.md)

Defined in: models.ts:6888

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:6886

Identifier of the dataset generation or loading algorithm.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:6882

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`FClassifJobSendRequestModel_FClassifEvaluationModel`](FClassifJobSendRequestModel_FClassifEvaluationModel.md)

Defined in: models.ts:6890

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:6884

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:6880

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:6892

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:6878

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:6894

Name of the target or label column.
