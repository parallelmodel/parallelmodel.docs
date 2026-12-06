[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: IncrementalPCAJobSendRequestModel\_IncrementalPCAInputModel

Defined in: [models.ts:7521](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7521)

Incremental PCA input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`IncrementalPCAJobSendRequestModel_IncrementalPCAClassifierParamsModel`](IncrementalPCAJobSendRequestModel_IncrementalPCAClassifierParamsModel.md)

Defined in: [models.ts:7527](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7527)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:7525](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7525)

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`IncrementalPCAJobSendRequestModel_IncrementalPCAEvaluationModel`](IncrementalPCAJobSendRequestModel_IncrementalPCAEvaluationModel.md)

Defined in: [models.ts:7535](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7535)

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:7531](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7531)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:7537](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7537)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:7523](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7523)

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:7529](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7529)

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`IncrementalPCAJobSendRequestModel_IncrementalPCAVectorizerParamsModel`](IncrementalPCAJobSendRequestModel_IncrementalPCAVectorizerParamsModel.md)

Defined in: [models.ts:7533](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7533)

Parameters used for text vectorization.
