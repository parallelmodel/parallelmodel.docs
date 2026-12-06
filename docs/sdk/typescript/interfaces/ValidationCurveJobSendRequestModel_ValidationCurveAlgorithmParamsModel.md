[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ValidationCurveJobSendRequestModel\_ValidationCurveAlgorithmParamsModel

Defined in: [models.ts:3360](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3360)

Validation Curve algorithm params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: [models.ts:3364](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3364)

Cross-validation configuration or number of folds.

***

### estimator

> **estimator**: [`ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsEstimatorModel`](ValidationCurveJobSendRequestModel_ValidationCurveAlgorithmParamsEstimatorModel.md)

Defined in: [models.ts:3362](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3362)

Estimator parameter.

***

### n\_jobs

> **n\_jobs**: `number`

Defined in: [models.ts:3366](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3366)

Requested or reported number of jobs.

***

### param\_name

> **param\_name**: `string`

Defined in: [models.ts:3368](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3368)

Param name parameter.

***

### param\_range

> **param\_range**: `number`[]

Defined in: [models.ts:3370](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3370)

Param range parameter.
