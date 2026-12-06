[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StandardScalerJobSendRequestModel\_StandardScalerInputModel

Defined in: models.ts:4745

Standard Scaler input configuration supplied in the job request.

## Properties

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:4753

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:4755

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:4761

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:4747

Blob identifier of the input dataset.

***

### keep\_other\_columns

> **keep\_other\_columns**: `boolean`

Defined in: models.ts:4759

Keep other columns value for this contract.

***

### preprocessor\_params

> **preprocessor\_params**: [`StandardScalerJobSendRequestModel_StandardScalerParams`](StandardScalerJobSendRequestModel_StandardScalerParams.md)

Defined in: models.ts:4751

Preprocessor params value for this contract.

***

### preprocessor\_type

> **preprocessor\_type**: `string`

Defined in: models.ts:4749

Preprocessor type value for this contract.

***

### target\_column?

> `optional` **target\_column?**: `string` \| `null`

Defined in: models.ts:4757

Name of the target or label column.
