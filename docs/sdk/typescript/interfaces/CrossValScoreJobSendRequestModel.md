[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: CrossValScoreJobSendRequestModel

Defined in: [models.ts:3747](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3747)

Request contract for submitting a Cross Val Score job.

## Properties

### input

> **input**: [`CrossValScoreJobSendRequestModel_CrossValScoreInputModel`](CrossValScoreJobSendRequestModel_CrossValScoreInputModel.md)

Defined in: [models.ts:3749](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3749)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3751](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3751)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3753](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3753)

Requested server-side execution timeout, in seconds.
