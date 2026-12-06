[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MiniBatchSparsePCAJobSendRequestModel\_MiniBatchSparsePCAInputModel

Defined in: models.ts:7682

Mini Batch Sparse PCA input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAClassifierParamsModel`](MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAClassifierParamsModel.md)

Defined in: models.ts:7688

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:7686

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAEvaluationModel`](MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAEvaluationModel.md)

Defined in: models.ts:7696

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:7692

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:7698

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:7684

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: models.ts:7690

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAVectorizerParamsModel`](MiniBatchSparsePCAJobSendRequestModel_MiniBatchSparsePCAVectorizerParamsModel.md)

Defined in: models.ts:7694

Parameters used for text vectorization.
