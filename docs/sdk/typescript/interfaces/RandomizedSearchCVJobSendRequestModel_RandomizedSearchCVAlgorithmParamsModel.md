[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RandomizedSearchCVJobSendRequestModel\_RandomizedSearchCVAlgorithmParamsModel

Defined in: models.ts:3490

Randomized Search CV algorithm params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: models.ts:3494

Cross-validation configuration or number of folds.

***

### estimator

> **estimator**: [`RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsEstimatorModel`](RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsEstimatorModel.md)

Defined in: models.ts:3492

Estimator parameter.

***

### n\_iter

> **n\_iter**: `number`

Defined in: models.ts:3500

Number of algorithm iterations.

***

### n\_jobs

> **n\_jobs**: `number`

Defined in: models.ts:3496

Requested or reported number of jobs.

***

### param\_distributions

> **param\_distributions**: [`RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsParamDistributionsModel`](RandomizedSearchCVJobSendRequestModel_RandomizedSearchCVAlgorithmParamsParamDistributionsModel.md)

Defined in: models.ts:3498

Param distributions parameter.

***

### random\_state

> **random\_state**: `number`

Defined in: models.ts:3502

Random seed used to control reproducibility.
