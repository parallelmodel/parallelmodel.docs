[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: DecisionTreeRegressorJobSendRequestModel\_DecisionTreeRegressorInputModel

Defined in: [models.ts:431](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L431)

Decision Tree Regressor input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorParamsModel`](DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorParamsModel.md)

Defined in: [models.ts:439](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L439)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:437](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L437)

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:441](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L441)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:443](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L443)

Format of the input dataset file.

***

### target\_column

> **target\_column**: `string`

Defined in: [models.ts:445](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L445)

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: [models.ts:435](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L435)

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [models.ts:433](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L433)

Blob identifier of the training dataset.

***

### tree\_artifacts

> **tree\_artifacts**: [`DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorTreeArtifactsModel`](DecisionTreeRegressorJobSendRequestModel_DecisionTreeRegressorTreeArtifactsModel.md)

Defined in: [models.ts:447](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L447)

Tree artifacts value for this contract.
