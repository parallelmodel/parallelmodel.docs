[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: CrossValPredictJobSendRequestModel\_CrossValPredictInputModel

Defined in: [models.ts:4156](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4156)

Cross Val Predict input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsModel`](CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsModel.md)

Defined in: [models.ts:4166](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4166)

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: [models.ts:4164](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4164)

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: [models.ts:4168](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4168)

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:4160](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4160)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:4162](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4162)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:4170](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4170)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:4158](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4158)

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: [models.ts:4172](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4172)

Name of the target or label column.
