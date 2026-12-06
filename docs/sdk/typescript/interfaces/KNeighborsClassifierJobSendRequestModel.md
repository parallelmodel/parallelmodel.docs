[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KNeighborsClassifierJobSendRequestModel

Defined in: [models.ts:8331](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8331)

Request contract for submitting a K Neighbors Classifier job.

## Properties

### input

> **input**: [`KNeighborsClassifierJobSendRequestModel_KNeighborsClassifierInputModel`](KNeighborsClassifierJobSendRequestModel_KNeighborsClassifierInputModel.md)

Defined in: [models.ts:8333](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8333)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelNeighborsOutputModel`](ParallelModelNeighborsOutputModel.md)

Defined in: [models.ts:8335](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8335)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:8337](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L8337)

Requested server-side execution timeout, in seconds.
