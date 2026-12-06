[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: BernoulliNBJobSendRequestModel\_BernoulliNBInputModel

Defined in: models.ts:1668

Bernoulli NB input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`BernoulliNBJobSendRequestModel_BernoulliNBParamsModel`](BernoulliNBJobSendRequestModel_BernoulliNBParamsModel.md)

Defined in: models.ts:1678

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:1676

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:1680

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:1682

Format of the input dataset file.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:1674

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:1672

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:1670

Blob identifier of the training dataset.
