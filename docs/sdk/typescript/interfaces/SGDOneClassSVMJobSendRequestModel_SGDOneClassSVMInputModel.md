[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SGDOneClassSVMJobSendRequestModel\_SGDOneClassSVMInputModel

Defined in: models.ts:5720

SGD One Class SVM input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: `Record`\<`string`, `unknown`\>

Defined in: models.ts:5728

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:5726

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:5730

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:5732

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:5738

Whether graph artifacts are requested.

***

### target\_column?

> `optional` **target\_column?**: `string` \| `null`

Defined in: models.ts:5734

Name of the target or label column.

***

### target\_columns?

> `optional` **target\_columns?**: `string`[] \| `null`

Defined in: models.ts:5736

Names of target or label columns.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:5724

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:5722

Blob identifier of the training dataset.
