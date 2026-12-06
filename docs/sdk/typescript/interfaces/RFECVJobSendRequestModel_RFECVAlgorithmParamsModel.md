[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: RFECVJobSendRequestModel\_RFECVAlgorithmParamsModel

Defined in: [models.ts:7009](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7009)

RFECV algorithm params configuration supplied in the job request.

## Properties

### cv

> **cv**: `number`

Defined in: [models.ts:7013](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7013)

Cross-validation configuration or number of folds.

***

### estimator

> **estimator**: [`RFECVJobSendRequestModel_RFECVEstimatorModel`](RFECVJobSendRequestModel_RFECVEstimatorModel.md)

Defined in: [models.ts:7011](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7011)

Estimator parameter.

***

### min\_features\_to\_select

> **min\_features\_to\_select**: `number`

Defined in: [models.ts:7019](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7019)

Minimum features to select setting.

***

### scoring

> **scoring**: `string`

Defined in: [models.ts:7015](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7015)

Scoring parameter.

***

### step

> **step**: `number`

Defined in: [models.ts:7017](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7017)

Step parameter.
