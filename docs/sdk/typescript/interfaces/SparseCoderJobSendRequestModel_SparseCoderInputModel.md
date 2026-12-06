[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SparseCoderJobSendRequestModel\_SparseCoderInputModel

Defined in: [models.ts:7574](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7574)

Sparse Coder input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`SparseCoderJobSendRequestModel_SparseCoderClassifierParamsModel`](SparseCoderJobSendRequestModel_SparseCoderClassifierParamsModel.md)

Defined in: [models.ts:7580](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7580)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:7578](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7578)

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`SparseCoderJobSendRequestModel_SparseCoderEvaluationModel`](SparseCoderJobSendRequestModel_SparseCoderEvaluationModel.md)

Defined in: [models.ts:7588](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7588)

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:7584](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7584)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:7590](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7590)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:7576](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7576)

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:7582](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7582)

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`SparseCoderJobSendRequestModel_SparseCoderVectorizerParamsModel`](SparseCoderJobSendRequestModel_SparseCoderVectorizerParamsModel.md)

Defined in: [models.ts:7586](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7586)

Parameters used for text vectorization.
