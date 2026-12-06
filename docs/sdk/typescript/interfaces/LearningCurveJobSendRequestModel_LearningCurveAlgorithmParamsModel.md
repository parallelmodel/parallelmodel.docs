[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LearningCurveJobSendRequestModel\_LearningCurveAlgorithmParamsModel

Defined in: models.ts:3665

Learning Curve algorithm params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: models.ts:3669

Cross-validation configuration or number of folds.

***

### estimator

> **estimator**: [`LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsEstimatorModel`](LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsEstimatorModel.md)

Defined in: models.ts:3667

Estimator parameter.

***

### n\_jobs

> **n\_jobs**: `number`

Defined in: models.ts:3671

Requested or reported number of jobs.

***

### random\_state

> **random\_state**: `number`

Defined in: models.ts:3677

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: models.ts:3675

Whether samples are shuffled before splitting.

***

### train\_sizes

> **train\_sizes**: `number`[]

Defined in: models.ts:3673

Train sizes parameter.
