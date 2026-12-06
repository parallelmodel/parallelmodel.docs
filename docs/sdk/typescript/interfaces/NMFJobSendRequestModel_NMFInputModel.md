[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: NMFJobSendRequestModel\_NMFInputModel

Defined in: [models.ts:7468](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7468)

NMF input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`NMFJobSendRequestModel_NMFClassifierParamsModel`](NMFJobSendRequestModel_NMFClassifierParamsModel.md)

Defined in: [models.ts:7474](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7474)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:7472](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7472)

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`NMFJobSendRequestModel_NMFEvaluationModel`](NMFJobSendRequestModel_NMFEvaluationModel.md)

Defined in: [models.ts:7482](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7482)

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:7478](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7478)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:7484](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7484)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:7470](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7470)

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:7476](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7476)

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`NMFJobSendRequestModel_NMFVectorizerParamsModel`](NMFJobSendRequestModel_NMFVectorizerParamsModel.md)

Defined in: [models.ts:7480](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7480)

Parameters used for text vectorization.
