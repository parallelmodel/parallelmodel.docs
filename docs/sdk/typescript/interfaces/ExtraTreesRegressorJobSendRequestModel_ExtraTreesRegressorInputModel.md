[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ExtraTreesRegressorJobSendRequestModel\_ExtraTreesRegressorInputModel

Defined in: models.ts:1496

Extra Trees Regressor input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`ExtraTreesRegressorJobSendRequestModel_ExtraTreesRegressorClassifierParamsModel`](ExtraTreesRegressorJobSendRequestModel_ExtraTreesRegressorClassifierParamsModel.md)

Defined in: models.ts:1510

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:1508

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:1504

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:1506

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:1502

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:1512

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:1514

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:1500

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:1498

Blob identifier of the training dataset.
