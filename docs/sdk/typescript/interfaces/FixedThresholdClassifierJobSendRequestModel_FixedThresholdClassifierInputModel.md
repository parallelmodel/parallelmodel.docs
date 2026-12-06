[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: FixedThresholdClassifierJobSendRequestModel\_FixedThresholdClassifierInputModel

Defined in: models.ts:3937

Fixed Threshold Classifier input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierAlgorithmParamsModel`](FixedThresholdClassifierJobSendRequestModel_FixedThresholdClassifierAlgorithmParamsModel.md)

Defined in: models.ts:3947

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3945

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3949

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3941

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3943

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3951

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3939

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3953

Name of the target or label column.
