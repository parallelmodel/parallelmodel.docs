[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: OPTICSJobSendRequestModel\_OPTICSInputModel

Defined in: [models.ts:4870](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4870)

OPTICS input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`OPTICSJobSendRequestModel_OPTICSClassifierParamsModel`](OPTICSJobSendRequestModel_OPTICSClassifierParamsModel.md)

Defined in: [models.ts:4876](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4876)

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `"OPTICS"`

Defined in: [models.ts:4874](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4874)

Algorithm identifier supplied to the worker.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:4880](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4880)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:4886](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4886)

Whether graph artifacts are requested.

***

### svd\_components

> **svd\_components**: `number`

Defined in: [models.ts:4884](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4884)

Requested number of singular value decomposition components.

***

### text\_column

> **text\_column**: `string`

Defined in: [models.ts:4878](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4878)

Name of the input text column.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: [models.ts:4872](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4872)

Blob identifier of the training dataset.

***

### vectorizer\_params

> **vectorizer\_params**: [`OPTICSJobSendRequestModel_OPTICSVectorizerParamsModel`](OPTICSJobSendRequestModel_OPTICSVectorizerParamsModel.md)

Defined in: [models.ts:4882](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4882)

Parameters used for text vectorization.
