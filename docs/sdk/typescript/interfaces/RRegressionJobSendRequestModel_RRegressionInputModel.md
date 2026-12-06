[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RRegressionJobSendRequestModel\_RRegressionInputModel

Defined in: models.ts:6305

R Regression input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`RRegressionJobSendRequestModel_RRegressionAlgorithmParamsModel`](RRegressionJobSendRequestModel_RRegressionAlgorithmParamsModel.md)

Defined in: models.ts:6317

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:6315

Identifier of the dataset generation or loading algorithm.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:6311

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`RRegressionJobSendRequestModel_RRegressionEvaluationModel`](RRegressionJobSendRequestModel_RRegressionEvaluationModel.md)

Defined in: models.ts:6319

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:6313

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:6309

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:6321

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:6307

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:6323

Name of the target or label column.
