[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelModelResponseModel

Defined in: models.ts:103

Model resource metadata returned by the authentication API.

## Properties

### accessTypes?

> `optional` **accessTypes?**: [`ModelAccessType`](../enumerations/ModelAccessType.md)

Defined in: models.ts:123

Access Types reported by the API or worker.

***

### createdAt?

> `optional` **createdAt?**: `string`

Defined in: models.ts:133

Created At reported by the API or worker.

***

### deletedAt?

> `optional` **deletedAt?**: `string` \| `null`

Defined in: models.ts:139

Deleted At reported by the API or worker.

***

### deletedByUserId?

> `optional` **deletedByUserId?**: `string` \| `null`

Defined in: models.ts:141

Deleted By User Id reported by the API or worker.

***

### description?

> `optional` **description?**: `string` \| `null`

Defined in: models.ts:111

Human-readable description of the resource.

***

### environment?

> `optional` **environment?**: [`ModelEnvironment`](../enumerations/ModelEnvironment.md)

Defined in: models.ts:115

Environment reported by the API or worker.

***

### id?

> `optional` **id?**: `string`

Defined in: models.ts:105

Identifier of the resource.

***

### isConnected?

> `optional` **isConnected?**: `boolean`

Defined in: models.ts:121

Indicates whether the resource is connected.

***

### isDeleted?

> `optional` **isDeleted?**: `boolean`

Defined in: models.ts:137

Indicates whether the resource is deleted.

***

### isLive?

> `optional` **isLive?**: `boolean`

Defined in: models.ts:119

Indicates whether the resource is live.

***

### lastAccessedAt?

> `optional` **lastAccessedAt?**: `string` \| `null`

Defined in: models.ts:125

Last Accessed At reported by the API or worker.

***

### lastAccessedBy?

> `optional` **lastAccessedBy?**: `string` \| `null`

Defined in: models.ts:127

Last Accessed By reported by the API or worker.

***

### lastAccessType?

> `optional` **lastAccessType?**: [`ModelAccessType`](../enumerations/ModelAccessType.md) \| `null`

Defined in: models.ts:129

Last Access Type reported by the API or worker.

***

### lastConnectedAt?

> `optional` **lastConnectedAt?**: `string` \| `null`

Defined in: models.ts:131

Last Connected At reported by the API or worker.

***

### lastModifiedAt?

> `optional` **lastModifiedAt?**: `string`

Defined in: models.ts:135

Last Modified At reported by the API or worker.

***

### modelType?

> `optional` **modelType?**: [`ModelType`](../enumerations/ModelType.md)

Defined in: models.ts:113

Model Type reported by the API or worker.

***

### name?

> `optional` **name?**: `string`

Defined in: models.ts:109

Name of the resource or output artifact.

***

### status?

> `optional` **status?**: [`ModelStatus`](../enumerations/ModelStatus.md)

Defined in: models.ts:117

Reported status of the resource, job, or operation.

***

### subscriptionId?

> `optional` **subscriptionId?**: `string`

Defined in: models.ts:107

Subscription Id reported by the API or worker.
