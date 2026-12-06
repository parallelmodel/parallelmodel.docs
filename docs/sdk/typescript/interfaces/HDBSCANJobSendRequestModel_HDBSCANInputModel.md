[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HDBSCANJobSendRequestModel\_HDBSCANInputModel

Defined in: [models.ts:5193](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5193)

HDBSCAN input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`HDBSCANJobSendRequestModel_HDBSCANClassifierParamsModel`](HDBSCANJobSendRequestModel_HDBSCANClassifierParamsModel.md)

Defined in: [models.ts:5199](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5199)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `"HDBSCAN"`

Defined in: [models.ts:5197](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5197)

Algorithm identifier supplied to the worker.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:5203](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5203)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:5209](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5209)

Whether graph artifacts are requested.

***

### svd\_components

> **svd\_components**: `number`

Defined in: [models.ts:5207](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5207)

Requested number of singular value decomposition components.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:5201](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5201)

Name of the input text column.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [models.ts:5195](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5195)

Blob identifier of the training dataset.

***

### vectorizer\_params

> **vectorizer\_params**: [`HDBSCANJobSendRequestModel_HDBSCANVectorizerParamsModel`](HDBSCANJobSendRequestModel_HDBSCANVectorizerParamsModel.md)

Defined in: [models.ts:5205](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5205)

Parameters used for text vectorization.
