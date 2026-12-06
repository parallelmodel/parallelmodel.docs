[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelPreprocessingStatusResponseModel\_Success

Defined in: models.ts:4441

Success variant of the Preprocessing Status Response contract.

## Properties

### dead\_letter\_error\_description?

> `optional` **dead\_letter\_error\_description?**: `string` \| `null`

Defined in: models.ts:4459

Additional error description for a dead-lettered job message.

***

### dead\_letter\_reason?

> `optional` **dead\_letter\_reason?**: `string` \| `null`

Defined in: models.ts:4457

Reported reason the job message was dead-lettered.

***

### elapsed\_milliseconds?

> `optional` **elapsed\_milliseconds?**: `number`

Defined in: models.ts:4447

Reported elapsed execution time in milliseconds.

***

### end\_time?

> `optional` **end\_time?**: `string`

Defined in: models.ts:4445

Reported operation end timestamp.

***

### job\_id?

> `optional` **job\_id?**: `string`

Defined in: models.ts:4449

Identifier of the remote job.

***

### start\_time?

> `optional` **start\_time?**: `string`

Defined in: models.ts:4443

Reported operation start timestamp.

***

### status?

> `optional` **status?**: `string`

Defined in: models.ts:4451

Reported status of the resource, job, or operation.

***

### subscription?

> `optional` **subscription?**: `string`

Defined in: models.ts:4455

Messaging subscription associated with the job.

***

### topic?

> `optional` **topic?**: `string`

Defined in: models.ts:4453

Messaging topic associated with the job.
