[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: AgglomerativeClusteringJobSendRequestModel\_AgglomerativeClusteringInputModel

Defined in: [models.ts:4958](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4958)

Agglomerative Clustering input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringClassifierParamsModel`](AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringClassifierParamsModel.md)

Defined in: [models.ts:4964](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4964)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `"AgglomerativeClustering"`

Defined in: [models.ts:4962](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4962)

Algorithm identifier supplied to the worker.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:4968](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4968)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:4974](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4974)

Whether graph artifacts are requested.

***

### svd\_components

> **svd\_components**: `number`

Defined in: [models.ts:4972](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4972)

Requested number of singular value decomposition components.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:4966](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4966)

Name of the input text column.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [models.ts:4960](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4960)

Blob identifier of the training dataset.

***

### vectorizer\_params

> **vectorizer\_params**: [`AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringVectorizerParamsModel`](AgglomerativeClusteringJobSendRequestModel_AgglomerativeClusteringVectorizerParamsModel.md)

Defined in: [models.ts:4970](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4970)

Parameters used for text vectorization.
