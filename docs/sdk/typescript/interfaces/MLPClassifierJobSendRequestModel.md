[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MLPClassifierJobSendRequestModel

Defined in: models.ts:249

Request contract for submitting a MLP Classifier job.

## Properties

### input

> **input**: [`MLPClassifierJobSendRequestModel_MLPClassifierInputModel`](MLPClassifierJobSendRequestModel_MLPClassifierInputModel.md)

Defined in: models.ts:251

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeuralNetworkOutputModel`](ParallelModelNeuralNetworkOutputModel.md)

Defined in: models.ts:253

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: models.ts:255

Requested server-side execution timeout, in seconds.
