[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelClusterPublishedOutputModel

Defined in: [cluster-responses.ts:308](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L308)

Output contract in the published clustering job request.

## Properties

### access\_tier

> **access\_tier**: `string`

Defined in: [cluster-responses.ts:316](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L316)

Storage access tier for the blob or artifact.

***

### artifact\_contract\_version

> **artifact\_contract\_version**: `string`

Defined in: [cluster-responses.ts:322](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L322)

Version identifier of the output artifact contract.

***

### description?

> `optional` **description?**: `string` \| `null`

Defined in: [cluster-responses.ts:312](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L312)

Human-readable description of the resource.

***

### encryption\_key

> **encryption\_key**: `string`

Defined in: [cluster-responses.ts:320](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L320)

Encryption key associated with the output or stored resource.

***

### name

> **name**: `string`

Defined in: [cluster-responses.ts:310](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L310)

Name of the resource or output artifact.

***

### record\_type

> **record\_type**: `string`

Defined in: [cluster-responses.ts:314](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L314)

Storage record classification for the blob or artifact.

***

### tags

> **tags**: `string`[]

Defined in: [cluster-responses.ts:318](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L318)

Metadata tags associated with the resource.
