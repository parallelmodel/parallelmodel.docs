[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SpectralClusteringJobSendRequestModel\_SpectralClusteringInputModel

Defined in: models.ts:4916

Spectral Clustering input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`SpectralClusteringJobSendRequestModel_SpectralClusteringClassifierParamsModel`](SpectralClusteringJobSendRequestModel_SpectralClusteringClassifierParamsModel.md)

Defined in: models.ts:4922

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `"SpectralClustering"`

Defined in: models.ts:4920

Algorithm identifier supplied to the worker.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:4926

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:4932

Whether graph artifacts are requested.

***

### svd\_components

> **svd\_components**: `number`

Defined in: models.ts:4930

Requested number of singular value decomposition components.

***

### text\_column

> **text\_column**: `string`

Defined in: models.ts:4924

Name of the input text column.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:4918

Blob identifier of the training dataset.

***

### vectorizer\_params

> **vectorizer\_params**: [`SpectralClusteringJobSendRequestModel_SpectralClusteringVectorizerParamsModel`](SpectralClusteringJobSendRequestModel_SpectralClusteringVectorizerParamsModel.md)

Defined in: models.ts:4928

Parameters used for text vectorization.
