[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StackingClassifierJobSendRequestModel\_StackingClassifierClassifierParamsModel

Defined in: [models.ts:971](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L971)

Stacking Classifier classifier params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: [models.ts:977](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L977)

Cross-validation configuration or number of folds.

***

### estimators

> **estimators**: [`StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsEstimatorModel`](StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsEstimatorModel.md)[]

Defined in: [models.ts:973](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L973)

Estimators parameter.

***

### final\_estimator

> **final\_estimator**: [`StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsEstimatorModel`](StackingClassifierJobSendRequestModel_StackingClassifierClassifierParamsEstimatorModel.md)

Defined in: [models.ts:975](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L975)

Final estimator parameter.

***

### passthrough

> **passthrough**: `boolean`

Defined in: [models.ts:979](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L979)

Passthrough parameter.
