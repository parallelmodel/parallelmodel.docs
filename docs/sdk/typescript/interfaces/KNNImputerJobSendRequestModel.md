[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KNNImputerJobSendRequestModel

Defined in: [models.ts:6018](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6018)

Request contract for submitting a KNN Imputer job.

## Properties

### input

> **input**: [`KNNImputerJobSendRequestModel_KNNImputerInputModel`](KNNImputerJobSendRequestModel_KNNImputerInputModel.md)

Defined in: [models.ts:6020](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6020)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelImputeOutputModel`](ParallelModelImputeOutputModel.md)

Defined in: [models.ts:6022](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6022)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:6024](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6024)

Requested server-side execution timeout, in seconds.
