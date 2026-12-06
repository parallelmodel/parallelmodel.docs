[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LogisticRegressionCVJobSendRequestModel\_LogisticRegressionCVInputModel

Defined in: [models.ts:5658](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5658)

Logistic Regression CV input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: `Record`\<`string`, `unknown`\>

Defined in: [models.ts:5666](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5666)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:5664](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5664)

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:5668](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5668)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:5670](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5670)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:5676](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5676)

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: [models.ts:5672](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5672)

Name of the target or label column.

***

### target\_columns?

> `optional` **target\_columns?**: `string`[] \| `null`

Defined in: [models.ts:5674](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5674)

Names of target or label columns.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: [models.ts:5662](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5662)

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [models.ts:5660](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5660)

Blob identifier of the training dataset.
