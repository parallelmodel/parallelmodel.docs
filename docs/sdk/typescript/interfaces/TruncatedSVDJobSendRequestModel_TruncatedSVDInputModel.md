[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: TruncatedSVDJobSendRequestModel\_TruncatedSVDInputModel

Defined in: [models.ts:7735](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7735)

Truncated SVD input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`TruncatedSVDJobSendRequestModel_TruncatedSVDClassifierParamsModel`](TruncatedSVDJobSendRequestModel_TruncatedSVDClassifierParamsModel.md)

Defined in: [models.ts:7741](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7741)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: [models.ts:7739](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7739)

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`TruncatedSVDJobSendRequestModel_TruncatedSVDEvaluationModel`](TruncatedSVDJobSendRequestModel_TruncatedSVDEvaluationModel.md)

Defined in: [models.ts:7749](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7749)

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:7745](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7745)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:7751](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7751)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:7737](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7737)

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:7743](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7743)

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`TruncatedSVDJobSendRequestModel_TruncatedSVDVectorizerParamsModel`](TruncatedSVDJobSendRequestModel_TruncatedSVDVectorizerParamsModel.md)

Defined in: [models.ts:7747](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L7747)

Parameters used for text vectorization.
