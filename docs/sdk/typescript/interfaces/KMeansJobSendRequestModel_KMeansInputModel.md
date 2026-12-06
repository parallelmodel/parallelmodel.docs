[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KMeansJobSendRequestModel\_KMeansInputModel

Defined in: models.ts:5149

K Means input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`KMeansJobSendRequestModel_KMeansClassifierParamsModel`](KMeansJobSendRequestModel_KMeansClassifierParamsModel.md)

Defined in: models.ts:5157

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `"KMeans"`

Defined in: models.ts:5155

Algorithm identifier supplied to the worker.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:5161

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:5167

Whether graph artifacts are requested.

***

### svd\_components

> **svd\_components**: `number`

Defined in: models.ts:5165

Requested number of singular value decomposition components.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:5153

Blob identifier of the test dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: models.ts:5159

Name of the input text column.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:5151

Blob identifier of the training dataset.

***

### vectorizer\_params

> **vectorizer\_params**: [`KMeansJobSendRequestModel_KMeansVectorizerParamsModel`](KMeansJobSendRequestModel_KMeansVectorizerParamsModel.md)

Defined in: models.ts:5163

Parameters used for text vectorization.
