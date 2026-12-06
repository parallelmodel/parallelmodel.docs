[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KNeighborsClassifierJobSendRequestModel\_KNeighborsClassifierInputModel

Defined in: models.ts:8340

K Neighbors Classifier input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`KNeighborsClassifierJobSendRequestModel_KNeighborsClassifierParamsModel`](KNeighborsClassifierJobSendRequestModel_KNeighborsClassifierParamsModel.md)

Defined in: models.ts:8348

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:8346

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:8350

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:8352

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:8356

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:8354

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:8344

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:8342

Blob identifier of the training dataset.
