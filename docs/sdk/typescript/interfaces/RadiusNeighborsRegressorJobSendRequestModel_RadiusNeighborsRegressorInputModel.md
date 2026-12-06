[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RadiusNeighborsRegressorJobSendRequestModel\_RadiusNeighborsRegressorInputModel

Defined in: models.ts:8189

Radius Neighbors Regressor input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`RadiusNeighborsRegressorJobSendRequestModel_RadiusNeighborsRegressorParamsModel`](RadiusNeighborsRegressorJobSendRequestModel_RadiusNeighborsRegressorParamsModel.md)

Defined in: models.ts:8197

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:8195

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:8199

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:8201

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:8205

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:8203

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:8193

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:8191

Blob identifier of the training dataset.
