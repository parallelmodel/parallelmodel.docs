[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelFeatureSelectionExtractResponseModel

Defined in: [models.ts:6153](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6153)

Feature Selection Extract Response contract used by the ParallelModel SDK.

## Properties

### elapsed\_milliseconds?

> `optional` **elapsed\_milliseconds?**: `number`

Defined in: [models.ts:6159](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6159)

Reported elapsed execution time in milliseconds.

***

### end\_time?

> `optional` **end\_time?**: `string`

Defined in: [models.ts:6157](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6157)

Reported operation end timestamp.

***

### filename?

> `optional` **filename?**: `string`

Defined in: [models.ts:6169](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6169)

Name of the file reported by the worker.

***

### model\_id?

> `optional` **model\_id?**: `string`

Defined in: [models.ts:6163](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6163)

Identifier of the ParallelModel model that owns the resource.

***

### size\_bytes?

> `optional` **size\_bytes?**: `number`

Defined in: [models.ts:6175](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6175)

Size of the reported file or artifact in bytes.

***

### source\_blob\_id?

> `optional` **source\_blob\_id?**: `string`

Defined in: [models.ts:6165](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6165)

Identifier of the blob from which the artifact was extracted.

***

### source\_format?

> `optional` **source\_format?**: `string`

Defined in: [models.ts:6173](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6173)

Format of the source file.

***

### source\_path?

> `optional` **source\_path?**: `string`

Defined in: [models.ts:6171](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6171)

Path of the source file within the artifact.

***

### start\_time?

> `optional` **start\_time?**: `string`

Defined in: [models.ts:6155](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6155)

Reported operation start timestamp.

***

### status?

> `optional` **status?**: `string`

Defined in: [models.ts:6161](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6161)

Reported status of the resource, job, or operation.

***

### upload\_status\_code?

> `optional` **upload\_status\_code?**: `number`

Defined in: [models.ts:6177](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6177)

Status code reported for the artifact upload.

***

### uploaded\_blob\_id?

> `optional` **uploaded\_blob\_id?**: `string`

Defined in: [models.ts:6167](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L6167)

Identifier of the newly uploaded extracted artifact.
