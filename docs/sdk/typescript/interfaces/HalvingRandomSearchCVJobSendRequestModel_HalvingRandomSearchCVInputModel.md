[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HalvingRandomSearchCVJobSendRequestModel\_HalvingRandomSearchCVInputModel

Defined in: models.ts:3075

Halving Random Search CV input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsModel`](HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsModel.md)

Defined in: models.ts:3085

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3083

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3087

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3079

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3081

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3089

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3077

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3091

Name of the target or label column.
