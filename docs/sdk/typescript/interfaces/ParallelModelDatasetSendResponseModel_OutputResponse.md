[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelDatasetSendResponseModel\_OutputResponse\<TAlgorithmParams\>

Defined in: models.ts:2344

Dataset Send Response Model Output Response contract used by the ParallelModel SDK.

## Type Parameters

### TAlgorithmParams

`TAlgorithmParams` = `unknown`

Type of the dataset algorithm parameters.

## Properties

### access\_tier?

> `optional` **access\_tier?**: `string` \| `null`

Defined in: models.ts:2352

Storage access tier for the blob or artifact.

***

### description?

> `optional` **description?**: `string` \| `null`

Defined in: models.ts:2348

Human-readable description of the resource.

***

### encryption\_key?

> `optional` **encryption\_key?**: `string` \| `null`

Defined in: models.ts:2356

Encryption key associated with the output or stored resource.

***

### name?

> `optional` **name?**: `string` \| `null`

Defined in: models.ts:2346

Name of the resource or output artifact.

***

### record\_type?

> `optional` **record\_type?**: `string` \| `null`

Defined in: models.ts:2350

Storage record classification for the blob or artifact.

***

### tags?

> `optional` **tags?**: `string`[] \| `null`

Defined in: models.ts:2354

Metadata tags associated with the resource.
