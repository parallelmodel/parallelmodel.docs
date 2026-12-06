[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: FunctionTransformerJobSendRequestModel\_FunctionTransformerInputModel

Defined in: models.ts:4710

Function Transformer input configuration supplied in the job request.

## Properties

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:4718

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:4720

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:4726

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:4712

Blob identifier of the input dataset.

***

### keep\_other\_columns

> **keep\_other\_columns**: `boolean`

Defined in: models.ts:4724

Keep other columns value for this contract.

***

### preprocessor\_params

> **preprocessor\_params**: [`FunctionTransformerJobSendRequestModel_FunctionTransformerParams`](FunctionTransformerJobSendRequestModel_FunctionTransformerParams.md)

Defined in: models.ts:4716

Preprocessor params value for this contract.

***

### preprocessor\_type

> **preprocessor\_type**: `string`

Defined in: models.ts:4714

Preprocessor type value for this contract.

***

### target\_column?

> `optional` **target\_column?**: `string` \| `null`

Defined in: models.ts:4722

Name of the target or label column.
