[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: CrossValidateJobSendRequestModel\_CrossValidateInputModel

Defined in: models.ts:3531

Cross Validate input configuration supplied in the job request.

## Properties

### algorithm\_params

> **algorithm\_params**: [`CrossValidateJobSendRequestModel_CrossValidateAlgorithmParamsModel`](CrossValidateJobSendRequestModel_CrossValidateAlgorithmParamsModel.md)

Defined in: models.ts:3541

Parameters supplied to the dataset algorithm.

***

### algorithm\_type

> **algorithm\_type**: `string`

Defined in: models.ts:3539

Identifier of the dataset generation or loading algorithm.

***

### evaluation?

> `optional` **evaluation?**: `unknown`

Defined in: models.ts:3543

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:3535

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:3537

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:3545

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:3533

Blob identifier of the input dataset.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:3547

Name of the target or label column.
