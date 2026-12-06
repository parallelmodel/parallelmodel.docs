[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: IterativeImputerJobSendRequestModel\_IterativeImputerInputModel

Defined in: models.ts:5921

Iterative Imputer input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`IterativeImputerJobSendRequestModel_IterativeImputerClassifierParamsModel`](IterativeImputerJobSendRequestModel_IterativeImputerClassifierParamsModel.md)

Defined in: models.ts:5927

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:5925

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:5929

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`IterativeImputerJobSendRequestModel_IterativeImputerEvaluationModel`](IterativeImputerJobSendRequestModel_IterativeImputerEvaluationModel.md)

Defined in: models.ts:5941

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:5931

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:5933

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:5943

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:5923

Blob identifier of the input dataset.

***

### keep\_other\_columns

> **keep\_other\_columns**: `boolean`

Defined in: models.ts:5939

Keep other columns value for this contract.

***

### missing\_tokens

> **missing\_tokens**: `string`[]

Defined in: models.ts:5935

Missing tokens value for this contract.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:5937

Name of the target or label column.
