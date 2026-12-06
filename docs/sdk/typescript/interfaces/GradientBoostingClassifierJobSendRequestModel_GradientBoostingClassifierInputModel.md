[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GradientBoostingClassifierJobSendRequestModel\_GradientBoostingClassifierInputModel

Defined in: [models.ts:1535](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1535)

Gradient Boosting Classifier input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`GradientBoostingClassifierJobSendRequestModel_GradientBoostingClassifierClassifierParamsModel`](GradientBoostingClassifierJobSendRequestModel_GradientBoostingClassifierClassifierParamsModel.md)

Defined in: [models.ts:1549](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1549)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:1547](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1547)

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: [models.ts:1543](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1543)

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:1545](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1545)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:1541](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1541)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:1551](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1551)

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: [models.ts:1553](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1553)

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: [models.ts:1539](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1539)

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [models.ts:1537](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1537)

Blob identifier of the training dataset.
