[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: DBSCANJobSendRequestModel\_DBSCANInputModel

Defined in: models.ts:5239

DBSCAN input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`DBSCANJobSendRequestModel_DBSCANClassifierParamsModel`](DBSCANJobSendRequestModel_DBSCANClassifierParamsModel.md)

Defined in: models.ts:5245

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `"DBSCAN"`

Defined in: models.ts:5243

Algorithm identifier supplied to the worker.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:5249

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:5255

Whether graph artifacts are requested.

***

### svd\_components

> **svd\_components**: `number`

Defined in: models.ts:5253

Requested number of singular value decomposition components.

***

### text\_column

> **text\_column**: `string`

Defined in: models.ts:5247

Name of the input text column.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:5241

Blob identifier of the training dataset.

***

### vectorizer\_params

> **vectorizer\_params**: [`DBSCANJobSendRequestModel_DBSCANVectorizerParamsModel`](DBSCANJobSendRequestModel_DBSCANVectorizerParamsModel.md)

Defined in: models.ts:5251

Parameters used for text vectorization.
