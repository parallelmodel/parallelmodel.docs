[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HistGradientBoostingClassifierJobSendRequestModel\_HistGradientBoostingClassifierInputModel

Defined in: models.ts:1453

Hist Gradient Boosting Classifier input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`HistGradientBoostingClassifierJobSendRequestModel_HistGradientBoostingClassifierClassifierParamsModel`](HistGradientBoostingClassifierJobSendRequestModel_HistGradientBoostingClassifierClassifierParamsModel.md)

Defined in: models.ts:1467

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:1465

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:1461

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:1463

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:1459

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:1469

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:1471

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:1457

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:1455

Blob identifier of the training dataset.
