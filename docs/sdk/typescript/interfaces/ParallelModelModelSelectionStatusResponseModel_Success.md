[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelModelSelectionStatusResponseModel\_Success

Defined in: [models.ts:2434](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2434)

Success variant of the Model Selection Status Response contract.

## Properties

### dead\_letter\_error\_description?

> `optional` **dead\_letter\_error\_description?**: `string` \| `null`

Defined in: [models.ts:2452](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2452)

Additional error description for a dead-lettered job message.

***

### dead\_letter\_reason?

> `optional` **dead\_letter\_reason?**: `string` \| `null`

Defined in: [models.ts:2450](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2450)

Reported reason the job message was dead-lettered.

***

### elapsed\_milliseconds?

> `optional` **elapsed\_milliseconds?**: `number`

Defined in: [models.ts:2440](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2440)

Reported elapsed execution time in milliseconds.

***

### end\_time?

> `optional` **end\_time?**: `string`

Defined in: [models.ts:2438](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2438)

Reported operation end timestamp.

***

### job\_id?

> `optional` **job\_id?**: `string`

Defined in: [models.ts:2442](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2442)

Identifier of the remote job.

***

### start\_time?

> `optional` **start\_time?**: `string`

Defined in: [models.ts:2436](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2436)

Reported operation start timestamp.

***

### status?

> `optional` **status?**: `string`

Defined in: [models.ts:2444](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2444)

Reported status of the resource, job, or operation.

***

### subscription?

> `optional` **subscription?**: `string`

Defined in: [models.ts:2448](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2448)

Messaging subscription associated with the job.

***

### topic?

> `optional` **topic?**: `string`

Defined in: [models.ts:2446](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2446)

Messaging topic associated with the job.
