[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PermutationTestScoreJobSendRequestModel

Defined in: [models.ts:3246](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3246)

Request contract for submitting a Permutation Test Score job.

## Properties

### input

> **input**: [`PermutationTestScoreJobSendRequestModel_PermutationTestScoreInputModel`](PermutationTestScoreJobSendRequestModel_PermutationTestScoreInputModel.md)

Defined in: [models.ts:3248](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3248)

Input data and configuration for the operation.

***

### output

> **output**: [`ParallelModelModelSelectionOutputModel`](ParallelModelModelSelectionOutputModel.md)

Defined in: [models.ts:3250](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3250)

Output artifact configuration and storage metadata.

***

### request\_timeout\_seconds?

> `optional` **request\_timeout\_seconds?**: `number`

Defined in: [models.ts:3252](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3252)

Requested server-side execution timeout, in seconds.
