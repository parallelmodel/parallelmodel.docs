[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PCAJobSendRequestModel\_PCAInputModel

Defined in: [models.ts:7148](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7148)

PCA input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`PCAJobSendRequestModel_PCAClassifierParamsModel`](PCAJobSendRequestModel_PCAClassifierParamsModel.md)

Defined in: [models.ts:7154](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7154)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:7152](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7152)

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`PCAJobSendRequestModel_PCAEvaluationModel`](PCAJobSendRequestModel_PCAEvaluationModel.md)

Defined in: [models.ts:7162](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7162)

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:7158](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7158)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:7164](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7164)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:7150](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7150)

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:7156](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7156)

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`PCAJobSendRequestModel_PCAVectorizerParamsModel`](PCAJobSendRequestModel_PCAVectorizerParamsModel.md)

Defined in: [models.ts:7160](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7160)

Parameters used for text vectorization.
