[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MissingIndicatorJobSendRequestModel\_MissingIndicatorInputModel

Defined in: [models.ts:6079](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6079)

Missing Indicator input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`MissingIndicatorJobSendRequestModel_MissingIndicatorClassifierParamsModel`](MissingIndicatorJobSendRequestModel_MissingIndicatorClassifierParamsModel.md)

Defined in: [models.ts:6085](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6085)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:6083](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6083)

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: [models.ts:6087](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6087)

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`MissingIndicatorJobSendRequestModel_MissingIndicatorEvaluationModel`](MissingIndicatorJobSendRequestModel_MissingIndicatorEvaluationModel.md)

Defined in: [models.ts:6099](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6099)

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:6089](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6089)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:6091](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6091)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:6101](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6101)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:6081](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6081)

Blob identifier of the input dataset.

***

### keep\_other\_columns

> **keep\_other\_columns**: `boolean`

Defined in: [models.ts:6097](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6097)

Keep other columns value for this contract.

***

### missing\_tokens

> **missing\_tokens**: `string`[]

Defined in: [models.ts:6093](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6093)

Missing tokens value for this contract.

***

### target\_column

> **target\_column**: `string`

Defined in: [models.ts:6095](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6095)

Name of the target or label column.
