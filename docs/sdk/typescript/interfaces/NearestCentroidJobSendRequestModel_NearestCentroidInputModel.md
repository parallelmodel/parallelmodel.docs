[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: NearestCentroidJobSendRequestModel\_NearestCentroidInputModel

Defined in: models.ts:8274

Nearest Centroid input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`NearestCentroidJobSendRequestModel_NearestCentroidParamsModel`](NearestCentroidJobSendRequestModel_NearestCentroidParamsModel.md)

Defined in: models.ts:8282

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:8280

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:8284

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:8286

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:8290

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:8288

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:8278

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:8276

Blob identifier of the training dataset.
