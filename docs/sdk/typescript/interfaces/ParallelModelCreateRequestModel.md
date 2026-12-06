[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelCreateRequestModel

Defined in: [models.ts:71](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L71)

Request contract for creating a model through the authentication API.

## Properties

### accessTypes?

> `optional` **accessTypes?**: [`ModelAccessType`](../enumerations/ModelAccessType.md)

Defined in: [models.ts:85](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L85)

Access Types value for this contract.

***

### description?

> `optional` **description?**: `string` \| `null`

Defined in: [models.ts:75](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L75)

Human-readable description of the resource.

***

### environment?

> `optional` **environment?**: [`ModelEnvironment`](../enumerations/ModelEnvironment.md)

Defined in: [models.ts:79](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L79)

Environment value for this contract.

***

### isLive?

> `optional` **isLive?**: `boolean`

Defined in: [models.ts:83](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L83)

Indicates whether the resource is live.

***

### modelType?

> `optional` **modelType?**: [`ModelType`](../enumerations/ModelType.md)

Defined in: [models.ts:77](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L77)

Model Type value for this contract.

***

### name

> **name**: `string`

Defined in: [models.ts:73](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L73)

Name of the resource or output artifact.

***

### status?

> `optional` **status?**: [`ModelStatus`](../enumerations/ModelStatus.md)

Defined in: [models.ts:81](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L81)

Reported status of the resource, job, or operation.
