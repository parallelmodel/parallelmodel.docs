[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: FactorAnalysisJobSendRequestModel\_FactorAnalysisInputModel

Defined in: models.ts:7415

Factor Analysis input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`FactorAnalysisJobSendRequestModel_FactorAnalysisClassifierParamsModel`](FactorAnalysisJobSendRequestModel_FactorAnalysisClassifierParamsModel.md)

Defined in: models.ts:7421

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:7419

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`FactorAnalysisJobSendRequestModel_FactorAnalysisEvaluationModel`](FactorAnalysisJobSendRequestModel_FactorAnalysisEvaluationModel.md)

Defined in: models.ts:7429

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:7425

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:7431

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:7417

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: models.ts:7423

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`FactorAnalysisJobSendRequestModel_FactorAnalysisVectorizerParamsModel`](FactorAnalysisJobSendRequestModel_FactorAnalysisVectorizerParamsModel.md)

Defined in: models.ts:7427

Parameters used for text vectorization.
