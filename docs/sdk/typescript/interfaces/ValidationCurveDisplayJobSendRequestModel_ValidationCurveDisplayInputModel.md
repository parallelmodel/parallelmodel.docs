[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ValidationCurveDisplayJobSendRequestModel\_ValidationCurveDisplayInputModel

Defined in: models.ts:4064

Validation Curve Display input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayAlgorithmParamsModel`](ValidationCurveDisplayJobSendRequestModel_ValidationCurveDisplayAlgorithmParamsModel.md)

Defined in: models.ts:4074

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:4072

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:4076

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:4068

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:4070

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:4078

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:4066

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:4080

Name of the target or label column.
