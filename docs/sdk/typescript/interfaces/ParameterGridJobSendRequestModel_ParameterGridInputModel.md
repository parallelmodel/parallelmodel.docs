[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParameterGridJobSendRequestModel\_ParameterGridInputModel

Defined in: models.ts:2829

Parameter Grid input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`ParameterGridJobSendRequestModel_ParameterGridAlgorithmParamsModel`](ParameterGridJobSendRequestModel_ParameterGridAlgorithmParamsModel.md)

Defined in: models.ts:2839

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:2837

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:2841

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:2833

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:2835

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:2843

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:2831

Blob identifier of the input dataset.

***

### target\_column?

> `optional` **target\_column?**: `unknown`

Defined in: models.ts:2845

Name of the target or label column.
