[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: AffinityPropagationJobSendRequestModel

Defined in: [models.ts:4991](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4991)

Request contract for submitting a Affinity Propagation job.

## Properties

### input

> **input**: [`AffinityPropagationJobSendRequestModel_AffinityPropagationInputModel`](AffinityPropagationJobSendRequestModel_AffinityPropagationInputModel.md)

Defined in: [models.ts:4993](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4993)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelClusterOutputModel`](ParallelModelClusterOutputModel.md)

Defined in: [models.ts:4995](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4995)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:4997](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4997)

Requested server-side execution timeout, in seconds.
