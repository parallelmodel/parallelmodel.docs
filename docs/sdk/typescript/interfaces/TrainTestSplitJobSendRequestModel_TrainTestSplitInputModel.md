[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: TrainTestSplitJobSendRequestModel\_TrainTestSplitInputModel

Defined in: models.ts:3205

Train Test Split input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`TrainTestSplitJobSendRequestModel_TrainTestSplitAlgorithmParamsModel`](TrainTestSplitJobSendRequestModel_TrainTestSplitAlgorithmParamsModel.md)

Defined in: models.ts:3215

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3213

Identifier of the dataset generation or loading algorithm.

***

### evaluation

> **evaluation**: [`TrainTestSplitJobSendRequestModel_TrainTestSplitInputEvaluationModel`](TrainTestSplitJobSendRequestModel_TrainTestSplitInputEvaluationModel.md)

Defined in: models.ts:3217

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3209

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3211

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3219

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3207

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3221

Name of the target or label column.
