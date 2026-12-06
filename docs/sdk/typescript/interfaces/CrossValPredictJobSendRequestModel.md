[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: CrossValPredictJobSendRequestModel

Defined in: [models.ts:4147](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4147)

Request contract for submitting a Cross Val Predict job.

## Properties

### input

> **input**: [`CrossValPredictJobSendRequestModel_CrossValPredictInputModel`](CrossValPredictJobSendRequestModel_CrossValPredictInputModel.md)

Defined in: [models.ts:4149](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4149)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:4151](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4151)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4153](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4153)

Requested server-side execution timeout, in seconds.
