[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MutualInfoClassifJobSendRequestModel\_MutualInfoClassifInputModel

Defined in: models.ts:6561

Mutual Info Classif input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`MutualInfoClassifJobSendRequestModel_MutualInfoClassifAlgorithmParamsModel`](MutualInfoClassifJobSendRequestModel_MutualInfoClassifAlgorithmParamsModel.md)

Defined in: models.ts:6573

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:6571

Identifier of the dataset generation or loading algorithm.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:6567

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`MutualInfoClassifJobSendRequestModel_MutualInfoClassifEvaluationModel`](MutualInfoClassifJobSendRequestModel_MutualInfoClassifEvaluationModel.md)

Defined in: models.ts:6575

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:6569

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:6565

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:6577

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:6563

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:6579

Name of the target or label column.
