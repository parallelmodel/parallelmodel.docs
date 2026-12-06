[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StackingRegressorJobSendRequestModel\_StackingRegressorInputModel

Defined in: models.ts:1060

Stacking Regressor input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsModel`](StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsModel.md)

Defined in: models.ts:1074

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:1072

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:1068

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:1070

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:1066

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:1076

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:1078

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:1064

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:1062

Blob identifier of the training dataset.
