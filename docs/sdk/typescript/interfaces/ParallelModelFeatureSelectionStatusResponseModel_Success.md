[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelFeatureSelectionStatusResponseModel\_Success

Defined in: [models.ts:6214](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6214)

Success variant of the Feature Selection Status Response contract.

## Properties

### dead\_letter\_error\_description?

> `optional` **dead\_letter\_error\_description?**: `string` \| `null`

Defined in: [models.ts:6232](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6232)

Additional error description for a dead-lettered job message.

***

### dead\_letter\_reason?

> `optional` **dead\_letter\_reason?**: `string` \| `null`

Defined in: [models.ts:6230](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6230)

Reported reason the job message was dead-lettered.

***

### elapsed\_milliseconds?

> `optional` **elapsed\_milliseconds?**: `number`

Defined in: [models.ts:6220](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6220)

Reported elapsed execution time in milliseconds.

***

### end\_time?

> `optional` **end\_time?**: `string`

Defined in: [models.ts:6218](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6218)

Reported operation end timestamp.

***

### job\_id?

> `optional` **job\_id?**: `string`

Defined in: [models.ts:6222](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6222)

Identifier of the remote job.

***

### start\_time?

> `optional` **start\_time?**: `string`

Defined in: [models.ts:6216](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6216)

Reported operation start timestamp.

***

### status?

> `optional` **status?**: `string`

Defined in: [models.ts:6224](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6224)

Reported status of the resource, job, or operation.

***

### subscription?

> `optional` **subscription?**: `string`

Defined in: [models.ts:6228](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6228)

Messaging subscription associated with the job.

***

### topic?

> `optional` **topic?**: `string`

Defined in: [models.ts:6226](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6226)

Messaging topic associated with the job.
