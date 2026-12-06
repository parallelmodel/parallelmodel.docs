[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: CrossValidateJobSendRequestModel

Defined in: [models.ts:3522](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3522)

Request contract for submitting a Cross Validate job.

## Properties

### input

> **input**: [`CrossValidateJobSendRequestModel_CrossValidateInputModel`](CrossValidateJobSendRequestModel_CrossValidateInputModel.md)

Defined in: [models.ts:3524](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3524)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3526](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3526)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3528](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3528)

Requested server-side execution timeout, in seconds.
