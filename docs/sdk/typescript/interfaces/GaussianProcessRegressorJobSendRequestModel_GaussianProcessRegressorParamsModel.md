[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GaussianProcessRegressorJobSendRequestModel\_GaussianProcessRegressorParamsModel

Defined in: models.ts:673

Gaussian Process Regressor params configuration supplied in the job request.

## Properties

### alpha

> **alpha**: `number`

Defined in: models.ts:677

Algorithm-specific regularization or weighting parameter.

***

### kernel

> **kernel**: [`GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorKernelModel`](GaussianProcessRegressorJobSendRequestModel_GaussianProcessRegressorKernelModel.md)

Defined in: models.ts:675

Kernel identifier used by the algorithm.

***

### normalize\_y

> **normalize\_y**: `boolean`

Defined in: models.ts:679

Normalize y parameter.

***

### random\_state

> **random\_state**: `number`

Defined in: models.ts:681

Random seed used to control reproducibility.
