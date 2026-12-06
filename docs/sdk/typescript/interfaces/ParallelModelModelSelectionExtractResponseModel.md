[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelModelSelectionExtractResponseModel

Defined in: [models.ts:2468](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2468)

Model Selection Extract Response contract used by the ParallelModel SDK.

## Properties

### elapsed\_milliseconds?

> `optional` **elapsed\_milliseconds?**: `number`

Defined in: [models.ts:2474](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2474)

Reported elapsed execution time in milliseconds.

***

### end\_time?

> `optional` **end\_time?**: `string`

Defined in: [models.ts:2472](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2472)

Reported operation end timestamp.

***

### filename?

> `optional` **filename?**: `string`

Defined in: [models.ts:2484](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2484)

Name of the file reported by the worker.

***

### model\_id?

> `optional` **model\_id?**: `string`

Defined in: [models.ts:2478](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2478)

Identifier of the ParallelModel model that owns the resource.

***

### size\_bytes?

> `optional` **size\_bytes?**: `number`

Defined in: [models.ts:2490](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2490)

Size of the reported file or artifact in bytes.

***

### source\_blob\_id?

> `optional` **source\_blob\_id?**: `string`

Defined in: [models.ts:2480](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2480)

Identifier of the blob from which the artifact was extracted.

***

### source\_format?

> `optional` **source\_format?**: `string`

Defined in: [models.ts:2488](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2488)

Format of the source file.

***

### source\_path?

> `optional` **source\_path?**: `string`

Defined in: [models.ts:2486](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2486)

Path of the source file within the artifact.

***

### start\_time?

> `optional` **start\_time?**: `string`

Defined in: [models.ts:2470](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2470)

Reported operation start timestamp.

***

### status?

> `optional` **status?**: `string`

Defined in: [models.ts:2476](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2476)

Reported status of the resource, job, or operation.

***

### upload\_status\_code?

> `optional` **upload\_status\_code?**: `number`

Defined in: [models.ts:2492](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2492)

Status code reported for the artifact upload.

***

### uploaded\_blob\_id?

> `optional` **uploaded\_blob\_id?**: `string`

Defined in: [models.ts:2482](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2482)

Identifier of the newly uploaded extracted artifact.
