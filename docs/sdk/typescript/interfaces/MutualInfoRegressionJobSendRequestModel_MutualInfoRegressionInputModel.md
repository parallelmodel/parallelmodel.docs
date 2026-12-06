[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MutualInfoRegressionJobSendRequestModel\_MutualInfoRegressionInputModel

Defined in: models.ts:6257

Mutual Info Regression input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionAlgorithmParamsModel`](MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionAlgorithmParamsModel.md)

Defined in: models.ts:6269

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:6267

Identifier of the dataset generation or loading algorithm.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:6263

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionEvaluationModel`](MutualInfoRegressionJobSendRequestModel_MutualInfoRegressionEvaluationModel.md)

Defined in: models.ts:6271

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:6265

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:6261

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:6273

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:6259

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:6275

Name of the target or label column.
