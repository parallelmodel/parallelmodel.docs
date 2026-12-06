[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: FRegressionJobSendRequestModel\_FRegressionInputModel

Defined in: [models.ts:6417](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6417)

F Regression input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`FRegressionJobSendRequestModel_FRegressionAlgorithmParamsModel`](FRegressionJobSendRequestModel_FRegressionAlgorithmParamsModel.md)

Defined in: [models.ts:6429](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6429)

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: [models.ts:6427](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6427)

Identifier of the dataset generation or loading algorithm.

***

### data\_type

> **data\_type**: `string`

Defined in: [models.ts:6423](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6423)

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`FRegressionJobSendRequestModel_FRegressionEvaluationModel`](FRegressionJobSendRequestModel_FRegressionEvaluationModel.md)

Defined in: [models.ts:6431](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6431)

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:6425](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6425)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:6421](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6421)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:6433](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6433)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:6419](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6419)

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: [models.ts:6435](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6435)

Name of the target or label column.
