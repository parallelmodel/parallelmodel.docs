[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MultinomialNBJobSendRequestModel\_MultinomialNBInputModel

Defined in: models.ts:1734

Multinomial NB input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`MultinomialNBJobSendRequestModel_MultinomialNBParamsModel`](MultinomialNBJobSendRequestModel_MultinomialNBParamsModel.md)

Defined in: models.ts:1744

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:1742

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:1746

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:1748

Format of the input dataset file.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:1740

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:1738

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:1736

Blob identifier of the training dataset.
