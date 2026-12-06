[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelImputeExtractResponseModel

Defined in: [models.ts:5826](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5826)

Impute Extract Response contract used by the ParallelModel SDK.

## Properties

### elapsed\_milliseconds?

> `optional` **elapsed\_milliseconds?**: `number`

Defined in: [models.ts:5832](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5832)

Reported elapsed execution time in milliseconds.

***

### end\_time?

> `optional` **end\_time?**: `string`

Defined in: [models.ts:5830](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5830)

Reported operation end timestamp.

***

### filename?

> `optional` **filename?**: `string`

Defined in: [models.ts:5842](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5842)

Name of the file reported by the worker.

***

### model\_id?

> `optional` **model\_id?**: `string`

Defined in: [models.ts:5836](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5836)

Identifier of the ParallelModel model that owns the resource.

***

### size\_bytes?

> `optional` **size\_bytes?**: `number`

Defined in: [models.ts:5848](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5848)

Size of the reported file or artifact in bytes.

***

### source\_blob\_id?

> `optional` **source\_blob\_id?**: `string`

Defined in: [models.ts:5838](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5838)

Identifier of the blob from which the artifact was extracted.

***

### source\_format?

> `optional` **source\_format?**: `string`

Defined in: [models.ts:5846](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5846)

Format of the source file.

***

### source\_path?

> `optional` **source\_path?**: `string`

Defined in: [models.ts:5844](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5844)

Path of the source file within the artifact.

***

### start\_time?

> `optional` **start\_time?**: `string`

Defined in: [models.ts:5828](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5828)

Reported operation start timestamp.

***

### status?

> `optional` **status?**: `string`

Defined in: [models.ts:5834](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5834)

Reported status of the resource, job, or operation.

***

### upload\_status\_code?

> `optional` **upload\_status\_code?**: `number`

Defined in: [models.ts:5850](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5850)

Status code reported for the artifact upload.

***

### uploaded\_blob\_id?

> `optional` **uploaded\_blob\_id?**: `string`

Defined in: [models.ts:5840](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L5840)

Identifier of the newly uploaded extracted artifact.
