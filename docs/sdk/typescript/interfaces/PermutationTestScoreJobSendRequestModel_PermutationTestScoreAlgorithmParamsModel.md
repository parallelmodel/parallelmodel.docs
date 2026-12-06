[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: PermutationTestScoreJobSendRequestModel\_PermutationTestScoreAlgorithmParamsModel

Defined in: models.ts:3274

Permutation Test Score algorithm params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: models.ts:3278

Cross-validation configuration or number of folds.

***

### estimator

> **estimator**: [`PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsEstimatorModel`](PermutationTestScoreJobSendRequestModel_PermutationTestScoreAlgorithmParamsEstimatorModel.md)

Defined in: models.ts:3276

Estimator parameter.

***

### n\_jobs

> **n\_jobs**: `number`

Defined in: models.ts:3280

Requested or reported number of jobs.

***

### n\_permutations

> **n\_permutations**: `number`

Defined in: models.ts:3282

Requested or reported number of permutations.

***

### random\_state

> **random\_state**: `number`

Defined in: models.ts:3284

Random seed used to control reproducibility.
