[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GaussianRandomProjectionJobSendRequestModel\_GaussianRandomProjectionInputModel

Defined in: [models.ts:7959](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7959)

Gaussian Random Projection input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionParamsModel`](GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionParamsModel.md)

Defined in: [models.ts:7965](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7965)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:7963](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7963)

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: [models.ts:7967](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7967)

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionEvaluationModel`](GaussianRandomProjectionJobSendRequestModel_GaussianRandomProjectionEvaluationModel.md)

Defined in: [models.ts:7973](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7973)

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:7969](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7969)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:7971](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7971)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:7975](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7975)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:7961](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7961)

Blob identifier of the input dataset.
