[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelPreprocessingExtractResponseModel

Defined in: [models.ts:4507](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4507)

Preprocessing Extract Response contract used by the ParallelModel SDK.

## Properties

### elapsed\_milliseconds?

> `optional` **elapsed\_milliseconds?**: `number`

Defined in: [models.ts:4513](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4513)

Reported elapsed execution time in milliseconds.

***

### end\_time?

> `optional` **end\_time?**: `string`

Defined in: [models.ts:4511](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4511)

Reported operation end timestamp.

***

### filename?

> `optional` **filename?**: `string`

Defined in: [models.ts:4523](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4523)

Name of the file reported by the worker.

***

### model\_id?

> `optional` **model\_id?**: `string`

Defined in: [models.ts:4517](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4517)

Identifier of the ParallelModel model that owns the resource.

***

### size\_bytes?

> `optional` **size\_bytes?**: `number`

Defined in: [models.ts:4529](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4529)

Size of the reported file or artifact in bytes.

***

### source\_blob\_id?

> `optional` **source\_blob\_id?**: `string`

Defined in: [models.ts:4519](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4519)

Identifier of the blob from which the artifact was extracted.

***

### source\_format?

> `optional` **source\_format?**: `string`

Defined in: [models.ts:4527](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4527)

Format of the source file.

***

### source\_path?

> `optional` **source\_path?**: `string`

Defined in: [models.ts:4525](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4525)

Path of the source file within the artifact.

***

### start\_time?

> `optional` **start\_time?**: `string`

Defined in: [models.ts:4509](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4509)

Reported operation start timestamp.

***

### status?

> `optional` **status?**: `string`

Defined in: [models.ts:4515](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4515)

Reported status of the resource, job, or operation.

***

### upload\_status\_code?

> `optional` **upload\_status\_code?**: `number`

Defined in: [models.ts:4531](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4531)

Status code reported for the artifact upload.

***

### uploaded\_blob\_id?

> `optional` **uploaded\_blob\_id?**: `string`

Defined in: [models.ts:4521](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4521)

Identifier of the newly uploaded extracted artifact.
