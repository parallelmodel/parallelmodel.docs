[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelPreprocessingStatusResponseModel\_Success

Defined in: [models.ts:4441](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4441)

Success variant of the Preprocessing Status Response contract.

## Properties

### dead\_letter\_error\_description?

> `optional` **dead\_letter\_error\_description?**: `string` \| `null`

Defined in: [models.ts:4459](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4459)

Additional error description for a dead-lettered job message.

***

### dead\_letter\_reason?

> `optional` **dead\_letter\_reason?**: `string` \| `null`

Defined in: [models.ts:4457](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4457)

Reported reason the job message was dead-lettered.

***

### elapsed\_milliseconds?

> `optional` **elapsed\_milliseconds?**: `number`

Defined in: [models.ts:4447](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4447)

Reported elapsed execution time in milliseconds.

***

### end\_time?

> `optional` **end\_time?**: `string`

Defined in: [models.ts:4445](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4445)

Reported operation end timestamp.

***

### job\_id?

> `optional` **job\_id?**: `string`

Defined in: [models.ts:4449](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4449)

Identifier of the remote job.

***

### start\_time?

> `optional` **start\_time?**: `string`

Defined in: [models.ts:4443](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4443)

Reported operation start timestamp.

***

### status?

> `optional` **status?**: `string`

Defined in: [models.ts:4451](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4451)

Reported status of the resource, job, or operation.

***

### subscription?

> `optional` **subscription?**: `string`

Defined in: [models.ts:4455](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4455)

Messaging subscription associated with the job.

***

### topic?

> `optional` **topic?**: `string`

Defined in: [models.ts:4453](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4453)

Messaging topic associated with the job.
