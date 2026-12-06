[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelDatasetSendRequestModel\_OutputModel\<TAlgorithmParams\>

Defined in: [models.ts:2076](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2076)

Output artifact and storage configuration for Dataset Send Request Model jobs.

## Type Parameters

### TAlgorithmParams

`TAlgorithmParams` = `unknown`

Type of the dataset algorithm parameters.

## Properties

### access\_tier?

> `optional` **access\_tier?**: `string` \| `null`

Defined in: [models.ts:2084](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2084)

Storage access tier for the blob or artifact.

***

### description?

> `optional` **description?**: `string` \| `null`

Defined in: [models.ts:2080](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2080)

Human-readable description of the resource.

***

### name?

> `optional` **name?**: `string` \| `null`

Defined in: [models.ts:2078](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2078)

Name of the resource or output artifact.

***

### record\_type?

> `optional` **record\_type?**: `string` \| `null`

Defined in: [models.ts:2082](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2082)

Storage record classification for the blob or artifact.

***

### tags?

> `optional` **tags?**: `string`[] \| `null`

Defined in: [models.ts:2086](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2086)

Metadata tags associated with the resource.
