[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LinearSVCJobSendRequestModel\_LinearSVCInputModel

Defined in: models.ts:4207

Linear SVC input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: `unknown`

Defined in: models.ts:4215

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:4213

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:4217

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:4219

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:4223

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:4221

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:4211

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:4209

Blob identifier of the training dataset.
