[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MiniBatchDictionaryLearningJobSendRequestModel\_MiniBatchDictionaryLearningInputModel

Defined in: [models.ts:7856](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7856)

Mini Batch Dictionary Learning input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningClassifierParamsModel`](MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningClassifierParamsModel.md)

Defined in: [models.ts:7862](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7862)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:7860](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7860)

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningEvaluationModel`](MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningEvaluationModel.md)

Defined in: [models.ts:7870](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7870)

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:7866](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7866)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:7872](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7872)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:7858](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7858)

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:7864](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7864)

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningVectorizerParamsModel`](MiniBatchDictionaryLearningJobSendRequestModel_MiniBatchDictionaryLearningVectorizerParamsModel.md)

Defined in: [models.ts:7868](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7868)

Parameters used for text vectorization.
