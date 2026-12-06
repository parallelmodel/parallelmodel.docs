[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SparsePCAJobSendRequestModel\_SparsePCAInputModel

Defined in: models.ts:7803

Sparse PCA input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`SparsePCAJobSendRequestModel_SparsePCAClassifierParamsModel`](SparsePCAJobSendRequestModel_SparsePCAClassifierParamsModel.md)

Defined in: models.ts:7809

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:7807

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`SparsePCAJobSendRequestModel_SparsePCAEvaluationModel`](SparsePCAJobSendRequestModel_SparsePCAEvaluationModel.md)

Defined in: models.ts:7817

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:7813

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:7819

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:7805

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: models.ts:7811

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`SparsePCAJobSendRequestModel_SparsePCAVectorizerParamsModel`](SparsePCAJobSendRequestModel_SparsePCAVectorizerParamsModel.md)

Defined in: models.ts:7815

Parameters used for text vectorization.
