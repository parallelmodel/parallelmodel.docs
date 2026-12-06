[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelCreateRequestModel

Defined in: models.ts:71

Request contract for creating a model through the authentication API.

## Properties

### accessTypes?

> `optional` **accessTypes?**: [`ModelAccessType`](../enumerations/ModelAccessType.md)

Defined in: models.ts:85

Access Types value for this contract.

***

### description?

> `optional` **description?**: `string` \| `null`

Defined in: models.ts:75

Human-readable description of the resource.

***

### environment?

> `optional` **environment?**: [`ModelEnvironment`](../enumerations/ModelEnvironment.md)

Defined in: models.ts:79

Environment value for this contract.

***

### isLive?

> `optional` **isLive?**: `boolean`

Defined in: models.ts:83

Indicates whether the resource is live.

***

### modelType?

> `optional` **modelType?**: [`ModelType`](../enumerations/ModelType.md)

Defined in: models.ts:77

Model Type value for this contract.

***

### name

> **name**: `string`

Defined in: models.ts:73

Name of the resource or output artifact.

***

### status?

> `optional` **status?**: [`ModelStatus`](../enumerations/ModelStatus.md)

Defined in: models.ts:81

Reported status of the resource, job, or operation.
