[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: OPTICSJobSendRequestModel\_OPTICSInputModel

Defined in: models.ts:4870

OPTICS input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`OPTICSJobSendRequestModel_OPTICSClassifierParamsModel`](OPTICSJobSendRequestModel_OPTICSClassifierParamsModel.md)

Defined in: models.ts:4876

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `"OPTICS"`

Defined in: models.ts:4874

Algorithm identifier supplied to the worker.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:4880

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:4886

Whether graph artifacts are requested.

***

### svd\_components

> **svd\_components**: `number`

Defined in: models.ts:4884

Requested number of singular value decomposition components.

***

### text\_column

> **text\_column**: `string`

Defined in: models.ts:4878

Name of the input text column.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:4872

Blob identifier of the training dataset.

***

### vectorizer\_params

> **vectorizer\_params**: [`OPTICSJobSendRequestModel_OPTICSVectorizerParamsModel`](OPTICSJobSendRequestModel_OPTICSVectorizerParamsModel.md)

Defined in: models.ts:4882

Parameters used for text vectorization.
