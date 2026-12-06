[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: KBinsDiscretizerJobSendRequestModel\_KBinsDiscretizerInputModel

Defined in: [models.ts:4789](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4789)

K Bins Discretizer input configuration supplied in the job request.

## Properties

### feature\_columns

> **feature\_columns**: `string`[]

Defined in: [models.ts:4797](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4797)

Ordered names of input feature columns.

***

### file\_format

> **file\_format**: `string`

Defined in: [models.ts:4799](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4799)

Format of the input dataset file.

***

### generate\_graphs

> **generate\_graphs**: `boolean`

Defined in: [models.ts:4805](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4805)

Whether graph artifacts are requested.

***

### input\_blob\_id

> **input\_blob\_id**: `string`

Defined in: [models.ts:4791](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4791)

Blob identifier of the input dataset.

***

### keep\_other\_columns

> **keep\_other\_columns**: `boolean`

Defined in: [models.ts:4803](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4803)

Keep other columns value for this contract.

***

### preprocessor\_params

> **preprocessor\_params**: [`KBinsDiscretizerJobSendRequestModel_KBinsDiscretizerParams`](KBinsDiscretizerJobSendRequestModel_KBinsDiscretizerParams.md)

Defined in: [models.ts:4795](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4795)

Preprocessor params value for this contract.

***

### preprocessor\_type

> **preprocessor\_type**: `string`

Defined in: [models.ts:4793](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4793)

Preprocessor type value for this contract.

***

### target\_column?

> `optional` **target\_column?**: `string` \| `null`

Defined in: [models.ts:4801](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4801)

Name of the target or label column.
