[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: VotingClassifierJobSendRequestModel

Defined in: [models.ts:1108](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1108)

Request contract for submitting a Voting Classifier job.

## Properties

### input

> **input**: [`VotingClassifierJobSendRequestModel_VotingClassifierInputModel`](VotingClassifierJobSendRequestModel_VotingClassifierInputModel.md)

Defined in: [models.ts:1110](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1110)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:1112](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1112)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1114](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1114)

Requested server-side execution timeout, in seconds.
