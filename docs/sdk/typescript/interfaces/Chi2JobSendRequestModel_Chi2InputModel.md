[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: Chi2JobSendRequestModel\_Chi2InputModel

Defined in: models.ts:7104

Chi2 input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`Chi2JobSendRequestModel_Chi2AlgorithmParamsModel`](Chi2JobSendRequestModel_Chi2AlgorithmParamsModel.md)

Defined in: models.ts:7116

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:7114

Identifier of the dataset generation or loading algorithm.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:7110

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`Chi2JobSendRequestModel_Chi2EvaluationModel`](Chi2JobSendRequestModel_Chi2EvaluationModel.md)

Defined in: models.ts:7118

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:7112

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:7108

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:7120

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:7106

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:7122

Name of the target or label column.
