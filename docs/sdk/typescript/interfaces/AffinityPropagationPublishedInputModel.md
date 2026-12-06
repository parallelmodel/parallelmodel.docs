[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: AffinityPropagationPublishedInputModel

Defined in: [cluster-responses.ts:6](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L6)

Published Affinity Propagation input configuration returned in the cluster job submission response.

## Extends

- [`ParallelModelClusterPublishedTrainTestInputModel`](ParallelModelClusterPublishedTrainTestInputModel.md)\<[`AffinityPropagationPublishedClassifierParamsModel`](AffinityPropagationPublishedClassifierParamsModel.md)\>

## Properties

### classifier\_params

> **classifier\_params**: [`AffinityPropagationPublishedClassifierParamsModel`](AffinityPropagationPublishedClassifierParamsModel.md)

Defined in: [cluster-responses.ts:274](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L274)

Algorithm-specific parameter values supplied to the worker.

#### Inherited from

[`ParallelModelClusterPublishedTrainTestInputModel`](ParallelModelClusterPublishedTrainTestInputModel.md).[`classifier_params`](ParallelModelClusterPublishedTrainTestInputModel.md#classifier_params)

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [cluster-responses.ts:272](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L272)

Algorithm identifier supplied to the worker.

#### Inherited from

[`ParallelModelClusterPublishedTrainTestInputModel`](ParallelModelClusterPublishedTrainTestInputModel.md).[`classifier_type`](ParallelModelClusterPublishedTrainTestInputModel.md#classifier_type)

***

### file\_format

> **file\_format**: `string`

Defined in: [cluster-responses.ts:278](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L278)

Format of the input dataset file.

#### Inherited from

[`ParallelModelClusterPublishedTrainTestInputModel`](ParallelModelClusterPublishedTrainTestInputModel.md).[`file_format`](ParallelModelClusterPublishedTrainTestInputModel.md#file_format)

***

### svd\_components

> **svd\_components**: `number`

Defined in: [cluster-responses.ts:282](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L282)

Requested number of singular value decomposition components.

#### Inherited from

[`ParallelModelClusterPublishedTrainTestInputModel`](ParallelModelClusterPublishedTrainTestInputModel.md).[`svd_components`](ParallelModelClusterPublishedTrainTestInputModel.md#svd_components)

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: [cluster-responses.ts:292](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L292)

Blob identifier of the test dataset.

#### Inherited from

[`ParallelModelClusterPublishedTrainTestInputModel`](ParallelModelClusterPublishedTrainTestInputModel.md).[`test_blob_id`](ParallelModelClusterPublishedTrainTestInputModel.md#test_blob_id)

***

### test\_encryption\_key

> **test\_encryption\_key**: `string`

Defined in: [cluster-responses.ts:294](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L294)

Encryption key associated with the test blob.

#### Inherited from

[`ParallelModelClusterPublishedTrainTestInputModel`](ParallelModelClusterPublishedTrainTestInputModel.md).[`test_encryption_key`](ParallelModelClusterPublishedTrainTestInputModel.md#test_encryption_key)

***

### text\_column

> **text\_column**: `string`

Defined in: [cluster-responses.ts:276](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L276)

Name of the input text column.

#### Inherited from

[`ParallelModelClusterPublishedTrainTestInputModel`](ParallelModelClusterPublishedTrainTestInputModel.md).[`text_column`](ParallelModelClusterPublishedTrainTestInputModel.md#text_column)

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [cluster-responses.ts:268](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L268)

Blob identifier of the training dataset.

#### Inherited from

[`ParallelModelClusterPublishedTrainTestInputModel`](ParallelModelClusterPublishedTrainTestInputModel.md).[`train_blob_id`](ParallelModelClusterPublishedTrainTestInputModel.md#train_blob_id)

***

### train\_encryption\_key

> **train\_encryption\_key**: `string`

Defined in: [cluster-responses.ts:270](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L270)

Encryption key associated with the training blob.

#### Inherited from

[`ParallelModelClusterPublishedTrainTestInputModel`](ParallelModelClusterPublishedTrainTestInputModel.md).[`train_encryption_key`](ParallelModelClusterPublishedTrainTestInputModel.md#train_encryption_key)

***

### vectorizer\_params

> **vectorizer\_params**: [`ParallelModelClusterPublishedVectorizerParamsModel`](ParallelModelClusterPublishedVectorizerParamsModel.md)

Defined in: [cluster-responses.ts:280](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L280)

Parameters used for text vectorization.

#### Inherited from

[`ParallelModelClusterPublishedTrainTestInputModel`](ParallelModelClusterPublishedTrainTestInputModel.md).[`vectorizer_params`](ParallelModelClusterPublishedTrainTestInputModel.md#vectorizer_params)
