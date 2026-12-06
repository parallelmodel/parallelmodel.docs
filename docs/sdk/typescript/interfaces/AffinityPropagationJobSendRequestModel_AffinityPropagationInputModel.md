[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: AffinityPropagationJobSendRequestModel\_AffinityPropagationInputModel

Defined in: [models.ts:5000](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5000)

Affinity Propagation input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`AffinityPropagationJobSendRequestModel_AffinityPropagationClassifierParamsModel`](AffinityPropagationJobSendRequestModel_AffinityPropagationClassifierParamsModel.md)

Defined in: [models.ts:5008](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5008)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `"AffinityPropagation"`

Defined in: [models.ts:5006](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5006)

Algorithm identifier supplied to the worker.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:5012](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5012)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:5018](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5018)

Whether graph artifacts are requested.

***

### svd\_components

> **svd\_components**: `number`

Defined in: [models.ts:5016](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5016)

Requested number of singular value decomposition components.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: [models.ts:5004](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5004)

Blob identifier of the test dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:5010](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5010)

Name of the input text column.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [models.ts:5002](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5002)

Blob identifier of the training dataset.

***

### vectorizer\_params

> **vectorizer\_params**: [`AffinityPropagationJobSendRequestModel_AffinityPropagationVectorizerParamsModel`](AffinityPropagationJobSendRequestModel_AffinityPropagationVectorizerParamsModel.md)

Defined in: [models.ts:5014](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5014)

Parameters used for text vectorization.
