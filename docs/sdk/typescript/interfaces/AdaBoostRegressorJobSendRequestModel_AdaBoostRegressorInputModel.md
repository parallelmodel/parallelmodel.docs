[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: AdaBoostRegressorJobSendRequestModel\_AdaBoostRegressorInputModel

Defined in: models.ts:1357

Ada Boost Regressor input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorClassifierParamsModel`](AdaBoostRegressorJobSendRequestModel_AdaBoostRegressorClassifierParamsModel.md)

Defined in: models.ts:1371

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:1369

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:1365

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:1367

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:1363

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:1373

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:1375

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:1361

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:1359

Blob identifier of the training dataset.
