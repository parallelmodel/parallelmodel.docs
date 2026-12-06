[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MiniBatchKMeansJobSendRequestModel\_MiniBatchKMeansInputModel

Defined in: models.ts:5105

Mini Batch K Means input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansClassifierParamsModel`](MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansClassifierParamsModel.md)

Defined in: models.ts:5113

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `"MiniBatchKMeans"`

Defined in: models.ts:5111

Algorithm identifier supplied to the worker.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:5117

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:5123

Whether graph artifacts are requested.

***

### svd\_components

> **svd\_components**: `number`

Defined in: models.ts:5121

Requested number of singular value decomposition components.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:5109

Blob identifier of the test dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: models.ts:5115

Name of the input text column.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:5107

Blob identifier of the training dataset.

***

### vectorizer\_params

> **vectorizer\_params**: [`MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansVectorizerParamsModel`](MiniBatchKMeansJobSendRequestModel_MiniBatchKMeansVectorizerParamsModel.md)

Defined in: models.ts:5119

Parameters used for text vectorization.
