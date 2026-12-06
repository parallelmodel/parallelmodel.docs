[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HalvingRandomSearchCVJobSendRequestModel\_HalvingRandomSearchCVAlgorithmParamsModel

Defined in: models.ts:3094

Halving Random Search CV algorithm params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: models.ts:3098

Cross-validation configuration or number of folds.

***

### estimator

> **estimator**: [`HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsEstimatorModel`](HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsEstimatorModel.md)

Defined in: models.ts:3096

Estimator parameter.

***

### n\_iter

> **n\_iter**: `number`

Defined in: models.ts:3104

Number of algorithm iterations.

***

### n\_jobs

> **n\_jobs**: `number`

Defined in: models.ts:3100

Requested or reported number of jobs.

***

### param\_distributions

> **param\_distributions**: [`HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsParamDistributionsModel`](HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsParamDistributionsModel.md)

Defined in: models.ts:3102

Param distributions parameter.

***

### random\_state

> **random\_state**: `number`

Defined in: models.ts:3106

Random seed used to control reproducibility.
