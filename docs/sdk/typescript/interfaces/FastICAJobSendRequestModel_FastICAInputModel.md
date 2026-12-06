[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: FastICAJobSendRequestModel\_FastICAInputModel

Defined in: [models.ts:7254](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7254)

Fast ICA input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`FastICAJobSendRequestModel_FastICAClassifierParamsModel`](FastICAJobSendRequestModel_FastICAClassifierParamsModel.md)

Defined in: [models.ts:7260](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7260)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:7258](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7258)

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`FastICAJobSendRequestModel_FastICAEvaluationModel`](FastICAJobSendRequestModel_FastICAEvaluationModel.md)

Defined in: [models.ts:7268](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7268)

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:7264](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7264)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:7270](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7270)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:7256](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7256)

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:7262](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7262)

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`FastICAJobSendRequestModel_FastICAVectorizerParamsModel`](FastICAJobSendRequestModel_FastICAVectorizerParamsModel.md)

Defined in: [models.ts:7266](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7266)

Parameters used for text vectorization.
