[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: DictionaryLearningJobSendRequestModel\_DictionaryLearningInputModel

Defined in: [models.ts:7307](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7307)

Dictionary Learning input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`DictionaryLearningJobSendRequestModel_DictionaryLearningClassifierParamsModel`](DictionaryLearningJobSendRequestModel_DictionaryLearningClassifierParamsModel.md)

Defined in: [models.ts:7313](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7313)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:7311](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7311)

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`DictionaryLearningJobSendRequestModel_DictionaryLearningEvaluationModel`](DictionaryLearningJobSendRequestModel_DictionaryLearningEvaluationModel.md)

Defined in: [models.ts:7321](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7321)

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:7317](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7317)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:7323](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7323)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:7309](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7309)

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:7315](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7315)

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`DictionaryLearningJobSendRequestModel_DictionaryLearningVectorizerParamsModel`](DictionaryLearningJobSendRequestModel_DictionaryLearningVectorizerParamsModel.md)

Defined in: [models.ts:7319](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7319)

Parameters used for text vectorization.
