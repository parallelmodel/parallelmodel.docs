[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: VarianceThresholdJobSendRequestModel\_VarianceThresholdInputModel

Defined in: [models.ts:6769](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6769)

Variance Threshold input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`VarianceThresholdJobSendRequestModel_VarianceThresholdAlgorithmParamsModel`](VarianceThresholdJobSendRequestModel_VarianceThresholdAlgorithmParamsModel.md)

Defined in: [models.ts:6781](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6781)

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: [models.ts:6779](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6779)

Identifier of the dataset generation or loading algorithm.

***

### data\_type

> **data\_type**: `string`

Defined in: [models.ts:6775](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6775)

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`VarianceThresholdJobSendRequestModel_VarianceThresholdEvaluationModel`](VarianceThresholdJobSendRequestModel_VarianceThresholdEvaluationModel.md)

Defined in: [models.ts:6783](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6783)

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:6777](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6777)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:6773](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6773)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:6785](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6785)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:6771](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6771)

Blob identifier of the input dataset.

***

### target\_column?

> `optional` **target\_column?**: `string` \| `null`

Defined in: [models.ts:6787](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6787)

Name of the target or label column.
