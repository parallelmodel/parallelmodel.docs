[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KernelPCAJobSendRequestModel\_KernelPCAInputModel

Defined in: models.ts:7629

Kernel PCA input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`KernelPCAJobSendRequestModel_KernelPCAClassifierParamsModel`](KernelPCAJobSendRequestModel_KernelPCAClassifierParamsModel.md)

Defined in: models.ts:7635

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:7633

Algorithm identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`KernelPCAJobSendRequestModel_KernelPCAEvaluationModel`](KernelPCAJobSendRequestModel_KernelPCAEvaluationModel.md)

Defined in: models.ts:7643

Evaluation value for this contract.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:7639

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:7645

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:7631

Blob identifier of the input dataset.

***

### text\_column

> **text\_column**: `string`

Defined in: models.ts:7637

Name of the input text column.

***

### vectorizer\_params

> **vectorizer\_params**: [`KernelPCAJobSendRequestModel_KernelPCAVectorizerParamsModel`](KernelPCAJobSendRequestModel_KernelPCAVectorizerParamsModel.md)

Defined in: models.ts:7641

Parameters used for text vectorization.
