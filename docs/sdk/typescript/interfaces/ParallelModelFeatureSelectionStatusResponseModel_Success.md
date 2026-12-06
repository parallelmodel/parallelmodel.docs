[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelFeatureSelectionStatusResponseModel\_Success

Defined in: models.ts:6214

Success variant of the Feature Selection Status Response contract.

## Properties

### dead\_letter\_error\_description?

> `optional` **dead\_letter\_error\_description?**: `string` \| `null`

Defined in: models.ts:6232

Additional error description for a dead-lettered job message.

***

### dead\_letter\_reason?

> `optional` **dead\_letter\_reason?**: `string` \| `null`

Defined in: models.ts:6230

Reported reason the job message was dead-lettered.

***

### elapsed\_milliseconds?

> `optional` **elapsed\_milliseconds?**: `number`

Defined in: models.ts:6220

Reported elapsed execution time in milliseconds.

***

### end\_time?

> `optional` **end\_time?**: `string`

Defined in: models.ts:6218

Reported operation end timestamp.

***

### job\_id?

> `optional` **job\_id?**: `string`

Defined in: models.ts:6222

Identifier of the remote job.

***

### start\_time?

> `optional` **start\_time?**: `string`

Defined in: models.ts:6216

Reported operation start timestamp.

***

### status?

> `optional` **status?**: `string`

Defined in: models.ts:6224

Reported status of the resource, job, or operation.

***

### subscription?

> `optional` **subscription?**: `string`

Defined in: models.ts:6228

Messaging subscription associated with the job.

***

### topic?

> `optional` **topic?**: `string`

Defined in: models.ts:6226

Messaging topic associated with the job.
