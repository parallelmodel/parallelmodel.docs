[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RandomTreesEmbeddingJobSendRequestModel\_RandomTreesEmbeddingInputModel

Defined in: models.ts:1281

Random Trees Embedding input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`RandomTreesEmbeddingJobSendRequestModel_RandomTreesEmbeddingClassifierParamsModel`](RandomTreesEmbeddingJobSendRequestModel_RandomTreesEmbeddingClassifierParamsModel.md)

Defined in: models.ts:1295

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:1293

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:1289

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:1291

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:1287

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:1297

Whether graph artifacts are requested.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:1285

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:1283

Blob identifier of the training dataset.
