[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: AgglomerativeClusteringPublishedInputModel

Defined in: [cluster-responses.ts:22](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L22)

Published Agglomerative Clustering input configuration returned in the cluster job submission response.

## Extends

- [`ParallelModelClusterPublishedInputModel`](ParallelModelClusterPublishedInputModel.md)\<[`AgglomerativeClusteringPublishedClassifierParamsModel`](AgglomerativeClusteringPublishedClassifierParamsModel.md)\>

## Properties

### classifier\_params

> **classifier\_params**: [`AgglomerativeClusteringPublishedClassifierParamsModel`](AgglomerativeClusteringPublishedClassifierParamsModel.md)

Defined in: [cluster-responses.ts:274](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L274)

Algorithm-specific parameter values supplied to the worker.

#### Inherited from

[`ParallelModelClusterPublishedInputModel`](ParallelModelClusterPublishedInputModel.md).[`classifier_params`](ParallelModelClusterPublishedInputModel.md#classifier_params)

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [cluster-responses.ts:272](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L272)

Algorithm identifier supplied to the worker.

#### Inherited from

[`ParallelModelClusterPublishedInputModel`](ParallelModelClusterPublishedInputModel.md).[`classifier_type`](ParallelModelClusterPublishedInputModel.md#classifier_type)

***

### file\_format

> **file\_format**: `string`

Defined in: [cluster-responses.ts:278](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L278)

Format of the input dataset file.

#### Inherited from

[`ParallelModelClusterPublishedInputModel`](ParallelModelClusterPublishedInputModel.md).[`file_format`](ParallelModelClusterPublishedInputModel.md#file_format)

***

### svd\_components

> **svd\_components**: `number`

Defined in: [cluster-responses.ts:282](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L282)

Requested number of singular value decomposition components.

#### Inherited from

[`ParallelModelClusterPublishedInputModel`](ParallelModelClusterPublishedInputModel.md).[`svd_components`](ParallelModelClusterPublishedInputModel.md#svd_components)

***

### text\_column

> **text\_column**: `string`

Defined in: [cluster-responses.ts:276](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L276)

Name of the input text column.

#### Inherited from

[`ParallelModelClusterPublishedInputModel`](ParallelModelClusterPublishedInputModel.md).[`text_column`](ParallelModelClusterPublishedInputModel.md#text_column)

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [cluster-responses.ts:268](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L268)

Blob identifier of the training dataset.

#### Inherited from

[`ParallelModelClusterPublishedInputModel`](ParallelModelClusterPublishedInputModel.md).[`train_blob_id`](ParallelModelClusterPublishedInputModel.md#train_blob_id)

***

### train\_encryption\_key

> **train\_encryption\_key**: `string`

Defined in: [cluster-responses.ts:270](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L270)

Encryption key associated with the training blob.

#### Inherited from

[`ParallelModelClusterPublishedInputModel`](ParallelModelClusterPublishedInputModel.md).[`train_encryption_key`](ParallelModelClusterPublishedInputModel.md#train_encryption_key)

***

### vectorizer\_params

> **vectorizer\_params**: [`ParallelModelClusterPublishedVectorizerParamsModel`](ParallelModelClusterPublishedVectorizerParamsModel.md)

Defined in: [cluster-responses.ts:280](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L280)

Parameters used for text vectorization.

#### Inherited from

[`ParallelModelClusterPublishedInputModel`](ParallelModelClusterPublishedInputModel.md).[`vectorizer_params`](ParallelModelClusterPublishedInputModel.md#vectorizer_params)
