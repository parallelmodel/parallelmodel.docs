[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KNNImputerJobSendRequestModel\_KNNImputerInputModel

Defined in: models.ts:6027

KNN Imputer input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`KNNImputerJobSendRequestModel_KNNImputerClassifierParamsModel`](KNNImputerJobSendRequestModel_KNNImputerClassifierParamsModel.md)

Defined in: models.ts:6033

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:6031

Algorithm identifier supplied to the worker.

***

### data\_type

> **data\_type**: `string`

Defined in: models.ts:6035

Data type identifier supplied to the worker.

***

### evaluation

> **evaluation**: [`KNNImputerJobSendRequestModel_KNNImputerEvaluationModel`](KNNImputerJobSendRequestModel_KNNImputerEvaluationModel.md)

Defined in: models.ts:6047

Evaluation value for this contract.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:6037

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:6039

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: models.ts:6049

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: models.ts:6029

Blob identifier of the input dataset.

***

### keep\_other\_columns

> **keep\_other\_columns**: `boolean`

Defined in: models.ts:6045

Keep other columns value for this contract.

***

### missing\_tokens

> **missing\_tokens**: `string`[]

Defined in: models.ts:6041

Missing tokens value for this contract.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:6043

Name of the target or label column.
