[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: NormalizeJobSendRequestModel\_NormalizeInputModel

Defined in: models.ts:4574

Normalize input configuration supplied in the job request.

## Properties

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:4582

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:4584

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:4590

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:4576

Blob identifier of the input dataset.

***

### keep\_other\_columns

> **keep\_other\_columns**: `boolean`

Defined in: models.ts:4588

Keep other columns value for this contract.

***

### preprocessor\_params

> **preprocessor\_params**: [`NormalizeJobSendRequestModel_NormalizeParams`](NormalizeJobSendRequestModel_NormalizeParams.md)

Defined in: models.ts:4580

Preprocessor params value for this contract.

***

### preprocessor\_type

> **preprocessor\_type**: `string`

Defined in: models.ts:4578

Preprocessor type value for this contract.

***

### target\_column?

> `optional` **target\_column?**: `string` \| `null`

Defined in: models.ts:4586

Name of the target or label column.
