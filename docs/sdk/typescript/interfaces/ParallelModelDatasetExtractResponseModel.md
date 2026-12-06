[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelDatasetExtractResponseModel

Defined in: models.ts:2013

Dataset Extract Response contract used by the ParallelModel SDK.

## Properties

### elapsed\_milliseconds?

> `optional` **elapsed\_milliseconds?**: `number`

Defined in: models.ts:2019

Reported elapsed execution time in milliseconds.

***

### end\_time?

> `optional` **end\_time?**: `string`

Defined in: models.ts:2017

Reported operation end timestamp.

***

### filename?

> `optional` **filename?**: `string`

Defined in: models.ts:2029

Name of the file reported by the worker.

***

### model\_id?

> `optional` **model\_id?**: `string`

Defined in: models.ts:2023

Identifier of the ParallelModel model that owns the resource.

***

### size\_bytes?

> `optional` **size\_bytes?**: `number`

Defined in: models.ts:2035

Size of the reported file or artifact in bytes.

***

### source\_blob\_id?

> `optional` **source\_blob\_id?**: `string`

Defined in: models.ts:2025

Identifier of the blob from which the artifact was extracted.

***

### source\_format?

> `optional` **source\_format?**: `string`

Defined in: models.ts:2033

Format of the source file.

***

### source\_path?

> `optional` **source\_path?**: `string`

Defined in: models.ts:2031

Path of the source file within the artifact.

***

### start\_time?

> `optional` **start\_time?**: `string`

Defined in: models.ts:2015

Reported operation start timestamp.

***

### status?

> `optional` **status?**: `string`

Defined in: models.ts:2021

Reported status of the resource, job, or operation.

***

### upload\_status\_code?

> `optional` **upload\_status\_code?**: `number`

Defined in: models.ts:2037

Status code reported for the artifact upload.

***

### uploaded\_blob\_id?

> `optional` **uploaded\_blob\_id?**: `string`

Defined in: models.ts:2027

Identifier of the newly uploaded extracted artifact.
