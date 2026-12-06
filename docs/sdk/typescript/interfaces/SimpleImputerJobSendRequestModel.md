[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SimpleImputerJobSendRequestModel

Defined in: [models.ts:5966](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5966)

Request contract for submitting a Simple Imputer job.

## Properties

### input

> **input**: [`SimpleImputerJobSendRequestModel_SimpleImputerInputModel`](SimpleImputerJobSendRequestModel_SimpleImputerInputModel.md)

Defined in: [models.ts:5968](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5968)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelImputeOutputModel`](ParallelModelImputeOutputModel.md)

Defined in: [models.ts:5970](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5970)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5972](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5972)

Requested server-side execution timeout, in seconds.
