[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelClusterPublishedInputModel\<TClassifierParams\>

Defined in: [cluster-responses.ts:266](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L266)

Published Parallel Model Cluster input configuration returned in the cluster job submission response.

## Extended by

- [`AgglomerativeClusteringPublishedInputModel`](AgglomerativeClusteringPublishedInputModel.md)
- [`DBSCANPublishedInputModel`](DBSCANPublishedInputModel.md)
- [`HDBSCANPublishedInputModel`](HDBSCANPublishedInputModel.md)
- [`OPTICSPublishedInputModel`](OPTICSPublishedInputModel.md)
- [`ParallelModelClusterPublishedTrainTestInputModel`](ParallelModelClusterPublishedTrainTestInputModel.md)
- [`SpectralClusteringPublishedInputModel`](SpectralClusteringPublishedInputModel.md)

## Type Parameters

### TClassifierParams

`TClassifierParams`

Type of the clustering algorithm parameters.

## Properties

### classifier\_params

> **classifier\_params**: `TClassifierParams`

Defined in: [cluster-responses.ts:274](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L274)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [cluster-responses.ts:272](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L272)

Algorithm identifier supplied to the worker.

***

### file\_format

> **file\_format**: `string`

Defined in: [cluster-responses.ts:278](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L278)

Format of the input dataset file.

***

### svd\_components

> **svd\_components**: `number`

Defined in: [cluster-responses.ts:282](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L282)

Requested number of singular value decomposition components.

***

### text\_column

> **text\_column**: `string`

Defined in: [cluster-responses.ts:276](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L276)

Name of the input text column.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [cluster-responses.ts:268](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L268)

Blob identifier of the training dataset.

***

### train\_encryption\_key

> **train\_encryption\_key**: `string`

Defined in: [cluster-responses.ts:270](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L270)

Encryption key associated with the training blob.

***

### vectorizer\_params

> **vectorizer\_params**: [`ParallelModelClusterPublishedVectorizerParamsModel`](ParallelModelClusterPublishedVectorizerParamsModel.md)

Defined in: [cluster-responses.ts:280](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L280)

Parameters used for text vectorization.
