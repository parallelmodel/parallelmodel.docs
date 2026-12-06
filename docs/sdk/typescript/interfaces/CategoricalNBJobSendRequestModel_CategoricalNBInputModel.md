[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: CategoricalNBJobSendRequestModel\_CategoricalNBInputModel

Defined in: models.ts:1765

Categorical NB input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`CategoricalNBJobSendRequestModel_CategoricalNBParamsModel`](CategoricalNBJobSendRequestModel_CategoricalNBParamsModel.md)

Defined in: models.ts:1775

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:1773

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:1777

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:1779

Format of the input dataset file.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:1771

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:1769

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:1767

Blob identifier of the training dataset.
