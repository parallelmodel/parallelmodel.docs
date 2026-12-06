[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: CrossValPredictJobSendRequestModel\_CrossValPredictAlgorithmParamsModel

Defined in: [models.ts:4175](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4175)

Cross Val Predict algorithm params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: [models.ts:4179](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4179)

Cross-validation configuration or number of folds.

***

### estimator

> **estimator**: [`CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsEstimatorModel`](CrossValPredictJobSendRequestModel_CrossValPredictAlgorithmParamsEstimatorModel.md)

Defined in: [models.ts:4177](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4177)

Estimator parameter.

***

### method

> **method**: `string`

Defined in: [models.ts:4183](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4183)

HTTP method used for the request.

***

### n\_jobs

> **n\_jobs**: `number`

Defined in: [models.ts:4181](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4181)

Requested or reported number of jobs.
