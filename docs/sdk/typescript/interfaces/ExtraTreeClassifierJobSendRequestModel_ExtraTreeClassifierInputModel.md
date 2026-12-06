[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ExtraTreeClassifierJobSendRequestModel\_ExtraTreeClassifierInputModel

Defined in: [models.ts:369](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L369)

Extra Tree Classifier input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierParamsModel`](ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierParamsModel.md)

Defined in: [models.ts:377](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L377)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:375](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L375)

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:379](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L379)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:381](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L381)

Format of the input dataset file.

***

### target\_column

> **target\_column**: `string`

Defined in: [models.ts:383](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L383)

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: [models.ts:373](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L373)

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [models.ts:371](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L371)

Blob identifier of the training dataset.

***

### tree\_artifacts

> **tree\_artifacts**: [`ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierTreeArtifactsModel`](ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierTreeArtifactsModel.md)

Defined in: [models.ts:385](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L385)

Tree artifacts value for this contract.
