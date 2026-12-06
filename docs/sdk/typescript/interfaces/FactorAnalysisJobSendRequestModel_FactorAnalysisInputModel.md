[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: FactorAnalysisJobSendRequestModel\_FactorAnalysisInputModel

Defined in: [models.ts:7415](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7415)

Factor Analysis input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`FactorAnalysisJobSendRequestModel_FactorAnalysisClassifierParamsModel`](FactorAnalysisJobSendRequestModel_FactorAnalysisClassifierParamsModel.md)

Defined in: [models.ts:7421](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7421)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:7419](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7419)

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`FactorAnalysisJobSendRequestModel_FactorAnalysisEvaluationModel`](FactorAnalysisJobSendRequestModel_FactorAnalysisEvaluationModel.md)

Defined in: [models.ts:7429](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7429)

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:7425](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7425)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:7431](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7431)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:7417](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7417)

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:7423](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7423)

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`FactorAnalysisJobSendRequestModel_FactorAnalysisVectorizerParamsModel`](FactorAnalysisJobSendRequestModel_FactorAnalysisVectorizerParamsModel.md)

Defined in: [models.ts:7427](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7427)

Parameters used for text vectorization.
