[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LearningCurveJobSendRequestModel\_LearningCurveAlgorithmParamsModel

Defined in: [models.ts:3665](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3665)

Learning Curve algorithm params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: [models.ts:3669](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3669)

Cross-validation configuration or number of folds.

***

### estimator

> **estimator**: [`LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsEstimatorModel`](LearningCurveJobSendRequestModel_LearningCurveAlgorithmParamsEstimatorModel.md)

Defined in: [models.ts:3667](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3667)

Estimator parameter.

***

### n\_jobs

> **n\_jobs**: `number`

Defined in: [models.ts:3671](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3671)

Requested or reported number of jobs.

***

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:3677](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3677)

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: [models.ts:3675](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3675)

Whether samples are shuffled before splitting.

***

### train\_sizes

> **train\_sizes**: `number`[]

Defined in: [models.ts:3673](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3673)

Train sizes parameter.
