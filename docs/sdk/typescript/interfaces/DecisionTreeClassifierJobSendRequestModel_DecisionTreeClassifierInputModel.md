[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: DecisionTreeClassifierJobSendRequestModel\_DecisionTreeClassifierInputModel

Defined in: models.ts:564

Decision Tree Classifier input configuration supplied in the job request.

## Properties

### classifier\_params

> **classifier\_params**: [`DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierParamsModel`](DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierParamsModel.md)

Defined in: models.ts:572

Algorithm-specific parameter values supplied to the worker.

***

### classifier\_type

> **classifier\_type**: `string`

Defined in: models.ts:570

Algorithm identifier supplied to the worker.

***

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: models.ts:574

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: models.ts:576

Format of the input dataset file.

***

### target\_column

> **target\_column**: `string`

Defined in: models.ts:578

Name of the target or label column.

***

### test\_blob\_id

> **test\_blob\_id**: `string`

Defined in: models.ts:568

Blob identifier of the test dataset.

***

### train\_blob\_id

> **train\_blob\_id**: `string`

Defined in: models.ts:566

Blob identifier of the training dataset.

***

### tree\_artifacts

> **tree\_artifacts**: [`DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierTreeArtifactsModel`](DecisionTreeClassifierJobSendRequestModel_DecisionTreeClassifierTreeArtifactsModel.md)

Defined in: models.ts:580

Tree artifacts value for this contract.
