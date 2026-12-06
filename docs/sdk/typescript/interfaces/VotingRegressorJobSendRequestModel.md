[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: VotingRegressorJobSendRequestModel

Defined in: [models.ts:996](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L996)

Request contract for submitting a Voting Regressor job.

## Properties

### input

> **input**: [`VotingRegressorJobSendRequestModel_VotingRegressorInputModel`](VotingRegressorJobSendRequestModel_VotingRegressorInputModel.md)

Defined in: [models.ts:998](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L998)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelEnsembleOutputModel`](ParallelModelEnsembleOutputModel.md)

Defined in: [models.ts:1000](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1000)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:1002](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1002)

Requested server-side execution timeout, in seconds.
