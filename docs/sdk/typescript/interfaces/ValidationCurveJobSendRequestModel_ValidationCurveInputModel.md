[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ValidationCurveJobSendRequestModel\_ValidationCurveInputModel

Defined in: models.ts:3341

Validation Curve input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsModel`](ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsModel.md)

Defined in: models.ts:3351

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3349

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3353

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3345

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3347

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3355

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3343

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3357

Name of the target or label column.
