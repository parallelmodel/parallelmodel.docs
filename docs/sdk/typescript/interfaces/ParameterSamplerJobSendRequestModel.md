[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParameterSamplerJobSendRequestModel

Defined in: [models.ts:3385](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3385)

Request contract for submitting a Parameter Sampler job.

## Properties

### input

> **input**: [`ParameterSamplerJobSendRequestModel_ParameterSamplerInputModel`](ParameterSamplerJobSendRequestModel_ParameterSamplerInputModel.md)

Defined in: [models.ts:3387](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3387)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3389](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3389)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3391](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3391)

Requested server-side execution timeout, in seconds.
