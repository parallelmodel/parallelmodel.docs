[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ExtraTreesClassifierJobSendRequestModel\_ExtraTreesClassifierInputModel

Defined in: models.ts:1629

Extra Trees Classifier input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`ExtraTreesClassifierJobSendRequestModel_ExtraTreesClassifierClassifierParamsModel`](ExtraTreesClassifierJobSendRequestModel_ExtraTreesClassifierClassifierParamsModel.md)

Defined in: models.ts:1643

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:1641

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:1637

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:1639

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:1635

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:1645

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:1647

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:1633

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:1631

Blob identifier of the training dataset.
