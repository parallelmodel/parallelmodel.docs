[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RFECVJobSendRequestModel\_RFECVInputModel

Defined in: [models.ts:6988](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6988)

RFECV input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`RFECVJobSendRequestModel_RFECVAlgorithmParamsModel`](RFECVJobSendRequestModel_RFECVAlgorithmParamsModel.md)

Defined in: [models.ts:7000](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7000)

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: [models.ts:6998](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6998)

Identifier of the dataset generation or loading algorithm.

***

### data\_type

> **data\_type**: `string`

Defined in: [models.ts:6994](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6994)

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`RFECVJobSendRequestModel_RFECVEvaluationModel`](RFECVJobSendRequestModel_RFECVEvaluationModel.md)

Defined in: [models.ts:7002](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7002)

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:6996](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6996)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:6992](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6992)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:7004](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7004)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:6990](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6990)

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: [models.ts:7006](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7006)

Name of the target or label column.
