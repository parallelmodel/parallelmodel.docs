[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: BirchJobSendRequestModel\_BirchInputModel

Defined in: [models.ts:5046](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5046)

Birch input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`BirchJobSendRequestModel_BirchClassifierParamsModel`](BirchJobSendRequestModel_BirchClassifierParamsModel.md)

Defined in: [models.ts:5054](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5054)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `"Birch"`

Defined in: [models.ts:5052](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5052)

Algorithm identifier supplied to the worker.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:5058](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5058)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:5064](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5064)

Whether graph artifacts are requested.

***

### svd\_components

> **svd\_components**: `number`

Defined in: [models.ts:5062](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5062)

Requested number of singular value decomposition components.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: [models.ts:5050](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5050)

Blob identifier of the test dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:5056](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5056)

Name of the input text column.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [models.ts:5048](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5048)

Blob identifier of the training dataset.

***

### vectorizer\_params

> **vectorizer\_params**: [`BirchJobSendRequestModel_BirchVectorizerParamsModel`](BirchJobSendRequestModel_BirchVectorizerParamsModel.md)

Defined in: [models.ts:5060](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5060)

Parameters used for text vectorization.
