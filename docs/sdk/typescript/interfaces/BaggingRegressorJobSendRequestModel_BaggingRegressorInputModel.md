[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: BaggingRegressorJobSendRequestModel\_BaggingRegressorInputModel

Defined in: models.ts:1172

Bagging Regressor input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`BaggingRegressorJobSendRequestModel_BaggingRegressorClassifierParamsModel`](BaggingRegressorJobSendRequestModel_BaggingRegressorClassifierParamsModel.md)

Defined in: models.ts:1186

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:1184

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:1180

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:1182

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:1178

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:1188

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:1190

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:1176

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:1174

Blob identifier of the training dataset.
