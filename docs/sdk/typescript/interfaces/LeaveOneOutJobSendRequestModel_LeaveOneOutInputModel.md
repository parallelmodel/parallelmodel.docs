[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LeaveOneOutJobSendRequestModel\_LeaveOneOutInputModel

Defined in: models.ts:3011

Leave One Out input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`LeaveOneOutJobSendRequestModel_LeaveOneOutAlgorithmParamsModel`](LeaveOneOutJobSendRequestModel_LeaveOneOutAlgorithmParamsModel.md)

Defined in: models.ts:3021

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3019

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3023

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3015

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3017

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3025

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3013

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3027

Name of the target or label column.
