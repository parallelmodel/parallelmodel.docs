[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LearningCurveDisplayJobSendRequestModel\_LearningCurveDisplayAlgorithmParamsModel

Defined in: [models.ts:3720](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3720)

Learning Curve Display algorithm params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: [models.ts:3724](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3724)

Cross-validation configuration or number of folds.

***

### estimator

> **estimator**: [`LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayAlgorithmParamsEstimatorModel`](LearningCurveDisplayJobSendRequestModel_LearningCurveDisplayAlgorithmParamsEstimatorModel.md)

Defined in: [models.ts:3722](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3722)

Estimator parameter.

***

### n\_jobs

> **n\_jobs**: `number`

Defined in: [models.ts:3726](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3726)

Requested or reported number of jobs.

***

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:3732](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3732)

Random seed used to control reproducibility.

***

### shuffle

> **shuffle**: `boolean`

Defined in: [models.ts:3730](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3730)

Whether samples are shuffled before splitting.

***

### train\_sizes

> **train\_sizes**: `number`[]

Defined in: [models.ts:3728](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3728)

Train sizes parameter.
