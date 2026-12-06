[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: TfidfTransformerJobSendRequestModel\_TfidfTransformerInputModel

Defined in: [models.ts:5371](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5371)

Tfidf Transformer input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`TfidfTransformerJobSendRequestModel_TfidfTransformerClassifierParamsModel`](TfidfTransformerJobSendRequestModel_TfidfTransformerClassifierParamsModel.md)

Defined in: [models.ts:5377](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5377)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:5375](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5375)

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`TfidfTransformerJobSendRequestModel_TfidfTransformerEvaluationModel`](TfidfTransformerJobSendRequestModel_TfidfTransformerEvaluationModel.md)

Defined in: [models.ts:5383](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5383)

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:5381](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5381)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:5385](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5385)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:5373](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5373)

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:5379](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5379)

Name of the input text column.
