[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: FRegressionJobSendRequestModel\_FRegressionInputModel

Defined in: models.ts:6417

F Regression input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`FRegressionJobSendRequestModel_FRegressionAlgorithmParamsModel`](FRegressionJobSendRequestModel_FRegressionAlgorithmParamsModel.md)

Defined in: models.ts:6429

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:6427

Identifier of the dataset generation or loading algorithm.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:6423

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`FRegressionJobSendRequestModel_FRegressionEvaluationModel`](FRegressionJobSendRequestModel_FRegressionEvaluationModel.md)

Defined in: models.ts:6431

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:6425

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:6421

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:6433

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:6419

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:6435

Name of the target or label column.
