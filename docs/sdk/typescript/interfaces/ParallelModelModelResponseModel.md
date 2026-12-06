[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelModelResponseModel

Defined in: [models.ts:103](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L103)

Model resource metadata returned by the authentication API.

## Properties

### accessTypes?

> `optional` **accessTypes?**: [`ModelAccessType`](../enumerations/ModelAccessType.md)

Defined in: [models.ts:123](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L123)

Access Types reported by the API or worker.

***

### createdAt?

> `optional` **createdAt?**: `string`

Defined in: [models.ts:133](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L133)

Created At reported by the API or worker.

***

### deletedAt?

> `optional` **deletedAt?**: `string` \| `null`

Defined in: [models.ts:139](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L139)

Deleted At reported by the API or worker.

***

### deletedByUserId?

> `optional` **deletedByUserId?**: `string` \| `null`

Defined in: [models.ts:141](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L141)

Deleted By User Id reported by the API or worker.

***

### description?

> `optional` **description?**: `string` \| `null`

Defined in: [models.ts:111](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L111)

Human-readable description of the resource.

***

### environment?

> `optional` **environment?**: [`ModelEnvironment`](../enumerations/ModelEnvironment.md)

Defined in: [models.ts:115](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L115)

Environment reported by the API or worker.

***

### id?

> `optional` **id?**: `string`

Defined in: [models.ts:105](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L105)

Identifier of the resource.

***

### isConnected?

> `optional` **isConnected?**: `boolean`

Defined in: [models.ts:121](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L121)

Indicates whether the resource is connected.

***

### isDeleted?

> `optional` **isDeleted?**: `boolean`

Defined in: [models.ts:137](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L137)

Indicates whether the resource is deleted.

***

### isLive?

> `optional` **isLive?**: `boolean`

Defined in: [models.ts:119](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L119)

Indicates whether the resource is live.

***

### lastAccessedAt?

> `optional` **lastAccessedAt?**: `string` \| `null`

Defined in: [models.ts:125](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L125)

Last Accessed At reported by the API or worker.

***

### lastAccessedBy?

> `optional` **lastAccessedBy?**: `string` \| `null`

Defined in: [models.ts:127](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L127)

Last Accessed By reported by the API or worker.

***

### lastAccessType?

> `optional` **lastAccessType?**: [`ModelAccessType`](../enumerations/ModelAccessType.md) \| `null`

Defined in: [models.ts:129](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L129)

Last Access Type reported by the API or worker.

***

### lastConnectedAt?

> `optional` **lastConnectedAt?**: `string` \| `null`

Defined in: [models.ts:131](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L131)

Last Connected At reported by the API or worker.

***

### lastModifiedAt?

> `optional` **lastModifiedAt?**: `string`

Defined in: [models.ts:135](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L135)

Last Modified At reported by the API or worker.

***

### modelType?

> `optional` **modelType?**: [`ModelType`](../enumerations/ModelType.md)

Defined in: [models.ts:113](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L113)

Model Type reported by the API or worker.

***

### name?

> `optional` **name?**: `string`

Defined in: [models.ts:109](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L109)

Name of the resource or output artifact.

***

### status?

> `optional` **status?**: [`ModelStatus`](../enumerations/ModelStatus.md)

Defined in: [models.ts:117](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L117)

Reported status of the resource, job, or operation.

***

### subscriptionId?

> `optional` **subscriptionId?**: `string`

Defined in: [models.ts:107](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L107)

Subscription Id reported by the API or worker.
