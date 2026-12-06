[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LatentDirichletAllocationJobSendRequestModel\_LatentDirichletAllocationInputModel

Defined in: models.ts:7362

Latent Dirichlet Allocation input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationClassifierParamsModel`](LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationClassifierParamsModel.md)

Defined in: models.ts:7368

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:7366

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationEvaluationModel`](LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationEvaluationModel.md)

Defined in: models.ts:7376

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:7372

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:7378

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:7364

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: models.ts:7370

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationVectorizerParamsModel`](LatentDirichletAllocationJobSendRequestModel_LatentDirichletAllocationVectorizerParamsModel.md)

Defined in: models.ts:7374

Parameters used for text vectorization.
