[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HDBSCANJobSendRequestModel\_HDBSCANInputModel

Defined in: models.ts:5193

HDBSCAN input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`HDBSCANJobSendRequestModel_HDBSCANClassifierParamsModel`](HDBSCANJobSendRequestModel_HDBSCANClassifierParamsModel.md)

Defined in: models.ts:5199

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `"HDBSCAN"`

Defined in: models.ts:5197

Algorithm identifier supplied to the worker.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:5203

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:5209

Whether graph artifacts are requested.

***

### svd\_components

> **svd\_components**: `number`

Defined in: models.ts:5207

Requested number of singular value decomposition components.

***

### text\_column

> **text\_column**: `string`

Defined in: models.ts:5201

Name of the input text column.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:5195

Blob identifier of the training dataset.

***

### vectorizer\_params

> **vectorizer\_params**: [`HDBSCANJobSendRequestModel_HDBSCANVectorizerParamsModel`](HDBSCANJobSendRequestModel_HDBSCANVectorizerParamsModel.md)

Defined in: models.ts:5205

Parameters used for text vectorization.
