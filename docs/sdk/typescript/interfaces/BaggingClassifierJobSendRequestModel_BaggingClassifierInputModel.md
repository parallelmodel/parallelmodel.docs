[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: BaggingClassifierJobSendRequestModel\_BaggingClassifierInputModel

Defined in: models.ts:856

Bagging Classifier input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`BaggingClassifierJobSendRequestModel_BaggingClassifierClassifierParamsModel`](BaggingClassifierJobSendRequestModel_BaggingClassifierClassifierParamsModel.md)

Defined in: models.ts:870

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:868

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:864

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:866

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:862

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:872

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:874

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:860

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:858

Blob identifier of the training dataset.
