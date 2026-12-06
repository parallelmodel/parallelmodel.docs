[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: IsotonicRegressionJobSendRequestModel\_IsotonicRegressionInputModel

Defined in: models.ts:769

Isotonic Regression input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`IsotonicRegressionJobSendRequestModel_IsotonicRegressionClassifierParamsModel`](IsotonicRegressionJobSendRequestModel_IsotonicRegressionClassifierParamsModel.md)

Defined in: models.ts:777

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:775

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:779

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:781

Format of the input dataset file.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:783

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:773

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:771

Blob identifier of the training dataset.
