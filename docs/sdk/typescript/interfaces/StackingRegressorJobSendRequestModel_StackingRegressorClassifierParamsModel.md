[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StackingRegressorJobSendRequestModel\_StackingRegressorClassifierParamsModel

Defined in: models.ts:1081

Stacking Regressor classifier params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: models.ts:1087

Cross-validation configuration or number of folds.

***

### estimators

> **estimators**: [`StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorModel`](StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorModel.md)[]

Defined in: models.ts:1083

Estimators parameter.

***

### final\_estimator

> **final\_estimator**: [`StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorModel`](StackingRegressorJobSendRequestModel_StackingRegressorClassifierParamsEstimatorModel.md)

Defined in: models.ts:1085

Final estimator parameter.

***

### passthrough

> **passthrough**: `boolean`

Defined in: models.ts:1089

Passthrough parameter.
