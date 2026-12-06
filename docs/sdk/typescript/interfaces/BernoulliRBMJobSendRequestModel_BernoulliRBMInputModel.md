[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: BernoulliRBMJobSendRequestModel\_BernoulliRBMInputModel

Defined in: models.ts:295

Bernoulli RBM input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`BernoulliRBMJobSendRequestModel_BernoulliRBMParamsModel`](BernoulliRBMJobSendRequestModel_BernoulliRBMParamsModel.md)

Defined in: models.ts:303

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:301

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:305

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:307

Format of the input dataset file.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:299

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:297

Blob identifier of the training dataset.
