[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ExtraTreeClassifierJobSendRequestModel

Defined in: [models.ts:360](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L360)

Request contract for submitting a Extra Tree Classifier job.

## Properties

### input

> **input**: [`ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierInputModel`](ExtraTreeClassifierJobSendRequestModel_ExtraTreeClassifierInputModel.md)

Defined in: [models.ts:362](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L362)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelTreeOutputModel`](ParallelModelTreeOutputModel.md)

Defined in: [models.ts:364](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L364)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:366](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L366)

Requested server-side execution timeout, in seconds.
