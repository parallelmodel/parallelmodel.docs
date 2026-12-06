[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GaussianNBJobSendRequestModel\_GaussianNBInputModel

Defined in: models.ts:1798

Gaussian NB input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`GaussianNBJobSendRequestModel_GaussianNBParamsModel`](GaussianNBJobSendRequestModel_GaussianNBParamsModel.md)

Defined in: models.ts:1808

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:1806

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:1810

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:1812

Format of the input dataset file.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:1804

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:1802

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:1800

Blob identifier of the training dataset.
