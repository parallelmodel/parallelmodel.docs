[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SGDClassifierJobSendRequestModel\_SGDClassifierInputModel

Defined in: [models.ts:5568](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5568)

SGD Classifier input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: `Record`\<`string`, `unknown`\>

Defined in: [models.ts:5576](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5576)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:5574](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5574)

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:5578](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5578)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:5580](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5580)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:5586](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5586)

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: [models.ts:5582](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5582)

Name of the target or label column.

***

### target\_columns?

> `optional` **target\_columns?**: `string`[] \| `null`

Defined in: [models.ts:5584](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5584)

Names of target or label columns.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: [models.ts:5572](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5572)

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [models.ts:5570](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5570)

Blob identifier of the training dataset.
