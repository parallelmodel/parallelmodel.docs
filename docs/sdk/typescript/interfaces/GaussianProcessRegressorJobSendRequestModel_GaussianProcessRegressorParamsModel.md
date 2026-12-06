[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GaussianProcessRegressorJobSendRequestModel\_GaussianProcessRegressorParamsModel

Defined in: [models.ts:673](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L673)

Gaussian Process Regressor params configuration supplied in the job request.

## Properties

### alpha

> **alpha**: `number`

Defined in: [models.ts:677](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L677)

Algorithm-specific regularization or weighting parameter.

***

### kernel

> **kernel**: [`GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorKernelModel`](GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorKernelModel.md)

Defined in: [models.ts:675](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L675)

Kernel identifier used by the algorithm.

***

### normalize\_y

> **normalize\_y**: `boolean`

Defined in: [models.ts:679](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L679)

Normalize y parameter.

***

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:681](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L681)

Random seed used to control reproducibility.
