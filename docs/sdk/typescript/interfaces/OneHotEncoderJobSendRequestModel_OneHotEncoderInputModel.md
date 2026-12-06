[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: OneHotEncoderJobSendRequestModel\_OneHotEncoderInputModel

Defined in: models.ts:4677

One Hot Encoder input configuration supplied in the job request.

## Properties

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:4685

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:4687

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:4693

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:4679

Blob identifier of the input dataset.

***

### keep\_other\_columns

> **keep\_other\_columns**: `boolean`

Defined in: models.ts:4691

Keep other columns value for this contract.

***

### preprocessor\_params

> **preprocessor\_params**: [`OneHotEncoderJobSendRequestModel_OneHotEncoderParams`](OneHotEncoderJobSendRequestModel_OneHotEncoderParams.md)

Defined in: models.ts:4683

Preprocessor params value for this contract.

***

### preprocessor\_type

> **preprocessor\_type**: `string`

Defined in: models.ts:4681

Preprocessor type value for this contract.

***

### target\_column?

> `optional` **target\_column?**: `string` \| `null`

Defined in: models.ts:4689

Name of the target or label column.
