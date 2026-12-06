[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MLPRegressorJobSendRequestModel\_MLPRegressorInputModel

Defined in: models.ts:332

MLP Regressor input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`MLPRegressorJobSendRequestModel_MLPRegressorParamsModel`](MLPRegressorJobSendRequestModel_MLPRegressorParamsModel.md)

Defined in: models.ts:340

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:338

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:342

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:344

Format of the input dataset file.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:346

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:336

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:334

Blob identifier of the training dataset.
