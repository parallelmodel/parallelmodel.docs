[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: BisectingKMeansJobSendRequestModel\_BisectingKMeansInputModel

Defined in: models.ts:5283

Bisecting K Means input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`BisectingKMeansJobSendRequestModel_BisectingKMeansClassifierParamsModel`](BisectingKMeansJobSendRequestModel_BisectingKMeansClassifierParamsModel.md)

Defined in: models.ts:5291

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `"BisectingKMeans"`

Defined in: models.ts:5289

Algorithm identifier supplied to the worker.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:5295

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:5301

Whether graph artifacts are requested.

***

### svd\_components

> **svd\_components**: `number`

Defined in: models.ts:5299

Requested number of singular value decomposition components.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:5287

Blob identifier of the test dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: models.ts:5293

Name of the input text column.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:5285

Blob identifier of the training dataset.

***

### vectorizer\_params

> **vectorizer\_params**: [`BisectingKMeansJobSendRequestModel_BisectingKMeansVectorizerParamsModel`](BisectingKMeansJobSendRequestModel_BisectingKMeansVectorizerParamsModel.md)

Defined in: models.ts:5297

Parameters used for text vectorization.
