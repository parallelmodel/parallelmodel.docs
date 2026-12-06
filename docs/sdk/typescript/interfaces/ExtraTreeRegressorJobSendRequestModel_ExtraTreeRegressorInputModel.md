[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ExtraTreeRegressorJobSendRequestModel\_ExtraTreeRegressorInputModel

Defined in: models.ts:504

Extra Tree Regressor input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorParamsModel`](ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorParamsModel.md)

Defined in: models.ts:512

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:510

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:514

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:516

Format of the input dataset file.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:518

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:508

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:506

Blob identifier of the training dataset.

***

### tree\_artifacts

> **tree\_artifacts**: [`ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorTreeArtifactsModel`](ExtraTreeRegressorJobSendRequestModel_ExtraTreeRegressorTreeArtifactsModel.md)

Defined in: models.ts:520

Tree artifacts value for this contract.
