[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GradientBoostingRegressorJobSendRequestModel\_GradientBoostingRegressorInputModel

Defined in: models.ts:1225

Gradient Boosting Regressor input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`GradientBoostingRegressorJobSendRequestModel_GradientBoostingRegressorClassifierParamsModel`](GradientBoostingRegressorJobSendRequestModel_GradientBoostingRegressorClassifierParamsModel.md)

Defined in: models.ts:1239

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:1237

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:1233

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:1235

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:1231

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:1241

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:1243

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:1229

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:1227

Blob identifier of the training dataset.
