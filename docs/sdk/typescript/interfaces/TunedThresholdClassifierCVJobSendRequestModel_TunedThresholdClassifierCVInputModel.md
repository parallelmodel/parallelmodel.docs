[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: TunedThresholdClassifierCVJobSendRequestModel\_TunedThresholdClassifierCVInputModel

Defined in: models.ts:2954

Tuned Threshold Classifier CV input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVAlgorithmParamsModel`](TunedThresholdClassifierCVJobSendRequestModel_TunedThresholdClassifierCVAlgorithmParamsModel.md)

Defined in: models.ts:2964

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:2962

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:2966

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:2958

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:2960

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:2968

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:2956

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:2970

Name of the target or label column.
