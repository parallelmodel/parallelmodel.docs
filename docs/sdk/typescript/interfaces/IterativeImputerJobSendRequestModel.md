[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: IterativeImputerJobSendRequestModel

Defined in: [models.ts:5912](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5912)

Request contract for submitting a Iterative Imputer job.

## Properties

### input

> **input**: [`IterativeImputerJobSendRequestModel_IterativeImputerInputModel`](IterativeImputerJobSendRequestModel_IterativeImputerInputModel.md)

Defined in: [models.ts:5914](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5914)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelImputeOutputModel`](ParallelModelImputeOutputModel.md)

Defined in: [models.ts:5916](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5916)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:5918](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5918)

Requested server-side execution timeout, in seconds.
