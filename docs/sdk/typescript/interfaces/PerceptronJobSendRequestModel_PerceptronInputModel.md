[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PerceptronJobSendRequestModel\_PerceptronInputModel

Defined in: models.ts:5690

Perceptron input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: `Record`\<`string`, `unknown`\>

Defined in: models.ts:5698

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:5696

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:5700

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:5702

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:5708

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:5704

Name of the target or label column.

***

### target\_columns?

> `optional` **target\_columns?**: `string`[] \| `null`

Defined in: models.ts:5706

Names of target or label columns.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:5694

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:5692

Blob identifier of the training dataset.
