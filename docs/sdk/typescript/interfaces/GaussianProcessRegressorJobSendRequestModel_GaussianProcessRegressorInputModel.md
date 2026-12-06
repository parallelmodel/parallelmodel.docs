[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GaussianProcessRegressorJobSendRequestModel\_GaussianProcessRegressorInputModel

Defined in: models.ts:654

Gaussian Process Regressor input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorParamsModel`](GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorParamsModel.md)

Defined in: models.ts:662

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:660

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:664

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:666

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:670

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:668

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:658

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:656

Blob identifier of the training dataset.
