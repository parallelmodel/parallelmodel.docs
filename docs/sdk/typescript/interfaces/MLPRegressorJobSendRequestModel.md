[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: MLPRegressorJobSendRequestModel

Defined in: [models.ts:323](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L323)

Request contract for submitting a MLP Regressor job.

## Properties

### input

> **input**: [`MLPRegressorJobSendRequestModel_MLPRegressorInputModel`](MLPRegressorJobSendRequestModel_MLPRegressorInputModel.md)

Defined in: [models.ts:325](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L325)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeuralNetworkOutputModel`](ParallelModelNeuralNetworkOutputModel.md)

Defined in: [models.ts:327](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L327)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:329](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L329)

Requested server-side execution timeout, in seconds.
