[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MiniBatchNMFJobSendRequestModel\_MiniBatchNMFInputModel

Defined in: models.ts:7201

Mini Batch NMF input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`MiniBatchNMFJobSendRequestModel_MiniBatchNMFClassifierParamsModel`](MiniBatchNMFJobSendRequestModel_MiniBatchNMFClassifierParamsModel.md)

Defined in: models.ts:7207

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:7205

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`MiniBatchNMFJobSendRequestModel_MiniBatchNMFEvaluationModel`](MiniBatchNMFJobSendRequestModel_MiniBatchNMFEvaluationModel.md)

Defined in: models.ts:7215

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:7211

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:7217

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:7203

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: models.ts:7209

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`MiniBatchNMFJobSendRequestModel_MiniBatchNMFVectorizerParamsModel`](MiniBatchNMFJobSendRequestModel_MiniBatchNMFVectorizerParamsModel.md)

Defined in: models.ts:7213

Parameters used for text vectorization.
