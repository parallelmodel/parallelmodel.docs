[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RFEJobSendRequestModel\_RFEInputModel

Defined in: models.ts:6353

RFE input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`RFEJobSendRequestModel_RFEAlgorithmParamsModel`](RFEJobSendRequestModel_RFEAlgorithmParamsModel.md)

Defined in: models.ts:6365

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:6363

Identifier of the dataset generation or loading algorithm.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:6359

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`RFEJobSendRequestModel_RFEEvaluationModel`](RFEJobSendRequestModel_RFEEvaluationModel.md)

Defined in: models.ts:6367

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:6361

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:6357

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:6369

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:6355

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:6371

Name of the target or label column.
