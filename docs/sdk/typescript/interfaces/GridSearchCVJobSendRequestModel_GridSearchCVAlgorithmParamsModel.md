[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GridSearchCVJobSendRequestModel\_GridSearchCVAlgorithmParamsModel

Defined in: [models.ts:2755](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2755)

Grid Search CV algorithm params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: [models.ts:2759](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2759)

Cross-validation configuration or number of folds.

***

### estimator

> **estimator**: [`GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsEstimatorModel`](GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsEstimatorModel.md)

Defined in: [models.ts:2757](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2757)

Estimator parameter.

***

### n\_jobs

> **n\_jobs**: `number`

Defined in: [models.ts:2761](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2761)

Requested or reported number of jobs.

***

### param\_grid

> **param\_grid**: [`GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsParamGridModel`](GridSearchCVJobSendRequestModel_GridSearchCVAlgorithmParamsParamGridModel.md)

Defined in: [models.ts:2763](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2763)

Param grid parameter.
