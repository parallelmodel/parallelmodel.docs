[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParameterGridJobSendRequestModel

Defined in: [models.ts:2820](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2820)

Request contract for submitting a Parameter Grid job.

## Properties

### input

> **input**: [`ParameterGridJobSendRequestModel_ParameterGridInputModel`](ParameterGridJobSendRequestModel_ParameterGridInputModel.md)

Defined in: [models.ts:2822](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2822)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:2824](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2824)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:2826](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2826)

Requested server-side execution timeout, in seconds.
