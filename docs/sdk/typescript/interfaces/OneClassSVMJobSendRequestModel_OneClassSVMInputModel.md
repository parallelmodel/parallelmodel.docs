[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: OneClassSVMJobSendRequestModel\_OneClassSVMInputModel

Defined in: models.ts:4263

One Class SVM input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: `unknown`

Defined in: models.ts:4271

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:4269

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:4273

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:4275

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:4279

Whether graph artifacts are requested.

***

### target\_column?

> `optional` **target\_column?**: `string` \| `null`

Defined in: models.ts:4277

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:4267

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:4265

Blob identifier of the training dataset.
