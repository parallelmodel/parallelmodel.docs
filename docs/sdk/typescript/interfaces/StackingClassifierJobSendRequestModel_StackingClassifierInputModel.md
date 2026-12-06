[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StackingClassifierJobSendRequestModel\_StackingClassifierInputModel

Defined in: [models.ts:950](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L950)

Stacking Classifier input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsModel`](StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsModel.md)

Defined in: [models.ts:964](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L964)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:962](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L962)

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: [models.ts:958](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L958)

Data type identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:960](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L960)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:956](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L956)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:966](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L966)

Whether graph artifacts are requested.

***

### target\_column

> **target\_column**: `string`

Defined in: [models.ts:968](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L968)

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: [models.ts:954](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L954)

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [models.ts:952](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L952)

Blob identifier of the training dataset.
