[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: QuantileTransformerJobSendRequestModel\_QuantileTransformerInputModel

Defined in: models.ts:4607

Quantile Transformer input configuration supplied in the job request.

## Properties

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:4615

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:4617

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:4623

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:4609

Blob identifier of the input dataset.

***

### keep\_other\_columns

> **keep\_other\_columns**: `boolean`

Defined in: models.ts:4621

Keep other columns value for this contract.

***

### preprocessor\_params

> **preprocessor\_params**: [`QuantileTransformerJobSendRequestModel_QuantileTransformerParams`](QuantileTransformerJobSendRequestModel_QuantileTransformerParams.md)

Defined in: models.ts:4613

Preprocessor params value for this contract.

***

### preprocessor\_type

> **preprocessor\_type**: `string`

Defined in: models.ts:4611

Preprocessor type value for this contract.

***

### target\_column?

> `optional` **target\_column?**: `string` \| `null`

Defined in: models.ts:4619

Name of the target or label column.
