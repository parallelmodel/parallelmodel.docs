[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GaussianProcessClassifierJobSendRequestModel\_GaussianProcessClassifierInputModel

Defined in: models.ts:705

Gaussian Process Classifier input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierParamsModel`](GaussianProcessClassifierJobSendRequestModel_GaussianProcessClassifierParamsModel.md)

Defined in: models.ts:713

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:711

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:715

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:717

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:721

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:719

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:709

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:707

Blob identifier of the training dataset.
