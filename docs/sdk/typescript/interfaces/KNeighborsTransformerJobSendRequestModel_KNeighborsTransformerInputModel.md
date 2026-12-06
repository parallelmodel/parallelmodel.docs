[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KNeighborsTransformerJobSendRequestModel\_KNeighborsTransformerInputModel

Defined in: models.ts:8123

K Neighbors Transformer input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`KNeighborsTransformerJobSendRequestModel_KNeighborsTransformerParamsModel`](KNeighborsTransformerJobSendRequestModel_KNeighborsTransformerParamsModel.md)

Defined in: models.ts:8131

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:8129

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:8133

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:8135

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:8137

Whether graph artifacts are requested.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:8127

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:8125

Blob identifier of the training dataset.
