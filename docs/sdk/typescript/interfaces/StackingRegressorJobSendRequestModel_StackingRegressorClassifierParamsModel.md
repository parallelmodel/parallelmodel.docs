[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StackingRegressorJobSendRequestModel\_StackingRegressorClassifierParamsModel

Defined in: [models.ts:1081](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1081)

Stacking Regressor classifier params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: [models.ts:1087](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1087)

Cross-validation configuration or number of folds.

***

### estimators

> **estimators**: [`StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorModel`](StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorModel.md)[]

Defined in: [models.ts:1083](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1083)

Estimators parameter.

***

### final\_estimator

> **final\_estimator**: [`StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorModel`](StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorModel.md)

Defined in: [models.ts:1085](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1085)

Final estimator parameter.

***

### passthrough

> **passthrough**: `boolean`

Defined in: [models.ts:1089](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1089)

Passthrough parameter.
