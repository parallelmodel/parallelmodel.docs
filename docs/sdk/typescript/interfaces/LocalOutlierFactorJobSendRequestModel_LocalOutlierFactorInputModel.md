[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LocalOutlierFactorJobSendRequestModel\_LocalOutlierFactorInputModel

Defined in: models.ts:8057

Local Outlier Factor input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`LocalOutlierFactorJobSendRequestModel_LocalOutlierFactorParamsModel`](LocalOutlierFactorJobSendRequestModel_LocalOutlierFactorParamsModel.md)

Defined in: models.ts:8065

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:8063

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:8067

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:8069

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:8071

Whether graph artifacts are requested.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:8061

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:8059

Blob identifier of the training dataset.
