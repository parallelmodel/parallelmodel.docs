[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KNeighborsRegressorJobSendRequestModel\_KNeighborsRegressorInputModel

Defined in: models.ts:8022

K Neighbors Regressor input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`KNeighborsRegressorJobSendRequestModel_KNeighborsRegressorParamsModel`](KNeighborsRegressorJobSendRequestModel_KNeighborsRegressorParamsModel.md)

Defined in: models.ts:8030

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:8028

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:8032

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:8034

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:8038

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:8036

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:8026

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:8024

Blob identifier of the training dataset.
