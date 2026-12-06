[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MLPClassifierJobSendRequestModel

Defined in: [models.ts:249](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L249)

Request contract for submitting a MLP Classifier job.

## Properties

### input

> **input**: [`MLPClassifierJobSendRequestModel_MLPClassifierInputModel`](MLPClassifierJobSendRequestModel_MLPClassifierInputModel.md)

Defined in: [models.ts:251](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L251)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeuralNetworkOutputModel`](ParallelModelNeuralNetworkOutputModel.md)

Defined in: [models.ts:253](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L253)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:255](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L255)

Requested server-side execution timeout, in seconds.
