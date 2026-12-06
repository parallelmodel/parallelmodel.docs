[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MLPRegressorJobSendRequestModel

Defined in: models.ts:323

Request contract for submitting a MLP Regressor job.

## Properties

### input

> **input**: [`MLPRegressorJobSendRequestModel_MLPRegressorInputModel`](MLPRegressorJobSendRequestModel_MLPRegressorInputModel.md)

Defined in: models.ts:325

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeuralNetworkOutputModel`](ParallelModelNeuralNetworkOutputModel.md)

Defined in: models.ts:327

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: models.ts:329

Requested server-side execution timeout, in seconds.
