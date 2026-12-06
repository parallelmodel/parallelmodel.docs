[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RadiusNeighborsTransformerJobSendRequestModel\_RadiusNeighborsTransformerInputModel

Defined in: models.ts:8156

Radius Neighbors Transformer input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`RadiusNeighborsTransformerJobSendRequestModel_RadiusNeighborsTransformerParamsModel`](RadiusNeighborsTransformerJobSendRequestModel_RadiusNeighborsTransformerParamsModel.md)

Defined in: models.ts:8164

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:8162

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:8166

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:8168

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:8170

Whether graph artifacts are requested.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:8160

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:8158

Blob identifier of the training dataset.
