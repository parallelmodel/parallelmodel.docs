[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: SequentialFeatureSelectorJobSendRequestModel\_SequentialFeatureSelectorAlgorithmParamsModel

Defined in: [models.ts:6943](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6943)

Sequential Feature Selector algorithm params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: [models.ts:6949](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6949)

Cross-validation configuration or number of folds.

***

### direction

> **direction**: `string`

Defined in: [models.ts:6951](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6951)

Direction parameter.

***

### estimator

> **estimator**: [`SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorEstimatorModel`](SequentialFeatureSelectorJobSendRequestModel_SequentialFeatureSelectorEstimatorModel.md)

Defined in: [models.ts:6945](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6945)

Estimator parameter.

***

### n\_features\_to\_select

> **n\_features\_to\_select**: `number`

Defined in: [models.ts:6947](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6947)

Requested or reported number of features to select.
