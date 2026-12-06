[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LearningCurveJobSendRequestModel\_LearningCurveInputModel

Defined in: models.ts:3646

Learning Curve input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsModel`](LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsModel.md)

Defined in: models.ts:3656

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3654

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3658

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3650

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3652

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3660

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3648

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3662

Name of the target or label column.
