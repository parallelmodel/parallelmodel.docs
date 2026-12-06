[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: CheckCvJobSendRequestModel\_CheckCvInputModel

Defined in: models.ts:3135

Check Cv input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`CheckCvJobSendRequestModel_CheckCvAlgorithmParamsModel`](CheckCvJobSendRequestModel_CheckCvAlgorithmParamsModel.md)

Defined in: models.ts:3145

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3143

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3147

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3139

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3141

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3149

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3137

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3151

Name of the target or label column.
