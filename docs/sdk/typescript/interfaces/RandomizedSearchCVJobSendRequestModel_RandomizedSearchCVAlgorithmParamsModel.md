[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RandomizedSearchCVJobSendRequestModel\_RandomizedSearchCVAlgorithmParamsModel

Defined in: [models.ts:3490](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3490)

Randomized Search CV algorithm params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: [models.ts:3494](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3494)

Cross-validation configuration or number of folds.

***

### estimator

> **estimator**: [`RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsEstimatorModel`](RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsEstimatorModel.md)

Defined in: [models.ts:3492](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3492)

Estimator parameter.

***

### n\_iter

> **n\_iter**: `number`

Defined in: [models.ts:3500](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3500)

Number of algorithm iterations.

***

### n\_jobs

> **n\_jobs**: `number`

Defined in: [models.ts:3496](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3496)

Requested or reported number of jobs.

***

### param\_distributions

> **param\_distributions**: [`RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsParamDistributionsModel`](RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsParamDistributionsModel.md)

Defined in: [models.ts:3498](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3498)

Param distributions parameter.

***

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:3502](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3502)

Random seed used to control reproducibility.
