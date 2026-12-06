[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HistGradientBoostingRegressorJobSendRequestModel\_HistGradientBoostingRegressorInputModel

Defined in: models.ts:1410

Hist Gradient Boosting Regressor input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`HistGradientBoostingRegressorJobSendRequestModel_HistGradientBoostingRegressorClassifierParamsModel`](HistGradientBoostingRegressorJobSendRequestModel_HistGradientBoostingRegressorClassifierParamsModel.md)

Defined in: models.ts:1424

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:1422

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:1418

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:1420

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:1416

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:1426

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:1428

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:1414

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:1412

Blob identifier of the training dataset.
