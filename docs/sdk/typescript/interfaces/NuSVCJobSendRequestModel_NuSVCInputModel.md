[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: NuSVCJobSendRequestModel\_NuSVCInputModel

Defined in: models.ts:4392

Nu SVC input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: `unknown`

Defined in: models.ts:4400

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:4398

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:4402

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:4404

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:4408

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:4406

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:4396

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:4394

Blob identifier of the training dataset.
