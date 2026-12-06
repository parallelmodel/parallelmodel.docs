[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GroupKFoldJobSendRequestModel\_GroupKFoldInputModel

Defined in: models.ts:3170

Group K Fold input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`GroupKFoldJobSendRequestModel_GroupKFoldAlgorithmParamsModel`](GroupKFoldJobSendRequestModel_GroupKFoldAlgorithmParamsModel.md)

Defined in: models.ts:3180

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3178

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3184

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3174

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3176

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3186

Whether graph artifacts are requested.

***

### group\_column

> **group\_column**: `string`

Defined in: models.ts:3182

Group column value for this contract.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3172

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3188

Name of the target or label column.
