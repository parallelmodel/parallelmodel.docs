[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HashingVectorizerJobSendRequestModel\_HashingVectorizerInputModel

Defined in: [models.ts:5435](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5435)

Hashing Vectorizer input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`HashingVectorizerJobSendRequestModel_HashingVectorizerClassifierParamsModel`](HashingVectorizerJobSendRequestModel_HashingVectorizerClassifierParamsModel.md)

Defined in: [models.ts:5441](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5441)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:5439](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5439)

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`HashingVectorizerJobSendRequestModel_HashingVectorizerEvaluationModel`](HashingVectorizerJobSendRequestModel_HashingVectorizerEvaluationModel.md)

Defined in: [models.ts:5447](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5447)

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:5445](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5445)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:5449](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5449)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:5437](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5437)

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:5443](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5443)

Name of the input text column.
