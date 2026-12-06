[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: HalvingRandomSearchCVJobSendRequestModel\_HalvingRandomSearchCVAlgorithmParamsModel

Defined in: [models.ts:3094](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3094)

Halving Random Search CV algorithm params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: [models.ts:3098](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3098)

Cross-validation configuration or number of folds.

***

### estimator

> **estimator**: [`HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsEstimatorModel`](HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsEstimatorModel.md)

Defined in: [models.ts:3096](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3096)

Estimator parameter.

***

### n\_iter

> **n\_iter**: `number`

Defined in: [models.ts:3104](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3104)

Number of algorithm iterations.

***

### n\_jobs

> **n\_jobs**: `number`

Defined in: [models.ts:3100](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3100)

Requested or reported number of jobs.

***

### param\_distributions

> **param\_distributions**: [`HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsParamDistributionsModel`](HalvingRandomSearchCVJobSendRequestModel_HalvingRandomSearchCVAlgorithmParamsParamDistributionsModel.md)

Defined in: [models.ts:3102](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3102)

Param distributions parameter.

***

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:3106](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3106)

Random seed used to control reproducibility.
