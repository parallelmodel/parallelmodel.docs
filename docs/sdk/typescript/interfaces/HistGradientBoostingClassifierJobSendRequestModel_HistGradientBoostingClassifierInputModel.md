[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HistGradientBoostingClassifierJobSendRequestModel\_HistGradientBoostingClassifierInputModel

Defined in: [models.ts:1453](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1453)

Hist Gradient Boosting Classifier input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`HistGradientBoostingClassifierJobSendRequestModel_HistGradientBoostingClassifierClassifierParamsModel`](HistGradientBoostingClassifierJobSendRequestModel_HistGradientBoostingClassifierClassifierParamsModel.md)

Defined in: [models.ts:1467](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1467)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:1465](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1465)

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: [models.ts:1461](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1461)

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:1463](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1463)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:1459](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1459)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:1469](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1469)

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: [models.ts:1471](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1471)

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: [models.ts:1457](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1457)

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [models.ts:1455](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1455)

Blob identifier of the training dataset.
