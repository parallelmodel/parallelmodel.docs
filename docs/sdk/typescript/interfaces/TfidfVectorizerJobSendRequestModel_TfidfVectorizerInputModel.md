[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: TfidfVectorizerJobSendRequestModel\_TfidfVectorizerInputModel

Defined in: models.ts:5327

Tfidf Vectorizer input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`TfidfVectorizerJobSendRequestModel_TfidfVectorizerClassifierParamsModel`](TfidfVectorizerJobSendRequestModel_TfidfVectorizerClassifierParamsModel.md)

Defined in: models.ts:5333

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:5331

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`TfidfVectorizerJobSendRequestModel_TfidfVectorizerEvaluationModel`](TfidfVectorizerJobSendRequestModel_TfidfVectorizerEvaluationModel.md)

Defined in: models.ts:5339

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:5337

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:5341

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:5329

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: models.ts:5335

Name of the input text column.
