[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: LabelBinarizeJobSendRequestModel\_LabelBinarizeInputModel

Defined in: [models.ts:4642](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4642)

Label Binarize input configuration supplied in the job request.

## Properties

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:4650](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4650)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:4652](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4652)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:4658](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4658)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:4644](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4644)

Blob identifier of the input dataset.

***

### keep\_other\_columns

> **keep\_other\_columns**: `boolean`

Defined in: [models.ts:4656](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4656)

Keep other columns value for this contract.

***

### preprocessor\_params

> **preprocessor\_params**: [`LabelBinarizeJobSendRequestModel_LabelBinarizeParams`](LabelBinarizeJobSendRequestModel_LabelBinarizeParams.md)

Defined in: [models.ts:4648](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4648)

Preprocessor params value for this contract.

***

### preprocessor\_type

> **preprocessor\_type**: `string`

Defined in: [models.ts:4646](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4646)

Preprocessor type value for this contract.

***

### target\_column

> **target\_column**: `string`

Defined in: [models.ts:4654](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4654)

Name of the target or label column.
