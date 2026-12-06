[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SVCJobSendRequestModel\_SVCInputModel

Defined in: models.ts:4364

SVC input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: `unknown`

Defined in: models.ts:4372

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:4370

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:4374

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:4376

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:4380

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:4378

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:4368

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:4366

Blob identifier of the training dataset.
