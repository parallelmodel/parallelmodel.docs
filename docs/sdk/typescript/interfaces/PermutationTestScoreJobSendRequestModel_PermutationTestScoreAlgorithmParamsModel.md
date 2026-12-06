[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PermutationTestScoreJobSendRequestModel\_PermutationTestScoreAlgorithmParamsModel

Defined in: [models.ts:3274](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3274)

Permutation Test Score algorithm params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: [models.ts:3278](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3278)

Cross-validation configuration or number of folds.

***

### estimator

> **estimator**: [`PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsEstimatorModel`](PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsEstimatorModel.md)

Defined in: [models.ts:3276](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3276)

Estimator parameter.

***

### n\_jobs

> **n\_jobs**: `number`

Defined in: [models.ts:3280](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3280)

Requested or reported number of jobs.

***

### n\_permutations

> **n\_permutations**: `number`

Defined in: [models.ts:3282](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3282)

Requested or reported number of permutations.

***

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:3284](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3284)

Random seed used to control reproducibility.
