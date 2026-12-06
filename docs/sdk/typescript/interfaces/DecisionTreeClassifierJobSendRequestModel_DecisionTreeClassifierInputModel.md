[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: DecisionTreeClassifierJobSendRequestModel\_DecisionTreeClassifierInputModel

Defined in: [models.ts:564](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L564)

Decision Tree Classifier input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierParamsModel`](DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierParamsModel.md)

Defined in: [models.ts:572](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L572)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:570](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L570)

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:574](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L574)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:576](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L576)

Format of the input dataset file.

***

### target\_column

> **target\_column**: `string`

Defined in: [models.ts:578](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L578)

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: [models.ts:568](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L568)

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [models.ts:566](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L566)

Blob identifier of the training dataset.

***

### tree\_artifacts

> **tree\_artifacts**: [`DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierTreeArtifactsModel`](DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierTreeArtifactsModel.md)

Defined in: [models.ts:580](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L580)

Tree artifacts value for this contract.
