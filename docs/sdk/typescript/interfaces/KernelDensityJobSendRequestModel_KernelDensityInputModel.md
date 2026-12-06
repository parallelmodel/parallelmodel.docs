[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KernelDensityJobSendRequestModel\_KernelDensityInputModel

Defined in: models.ts:8090

Kernel Density input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`KernelDensityJobSendRequestModel_KernelDensityParamsModel`](KernelDensityJobSendRequestModel_KernelDensityParamsModel.md)

Defined in: models.ts:8098

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:8096

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:8100

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:8102

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:8104

Whether graph artifacts are requested.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:8094

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:8092

Blob identifier of the training dataset.
