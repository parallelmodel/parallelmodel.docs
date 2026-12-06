[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelPreprocessingStatusResponseModel\_Error

Defined in: [models.ts:4462](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4462)

Error variant of the Preprocessing Status Response contract.

## Properties

### detail?

> `optional` **detail?**: `string`

Defined in: [models.ts:4470](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4470)

Detail reported by the API or worker.

***

### error\_code?

> `optional` **error\_code?**: `string` \| `null`

Defined in: [models.ts:4468](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4468)

Error code reported by the API or worker.

***

### ok?

> `optional` **ok?**: `boolean`

Defined in: [models.ts:4466](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4466)

Whether the operation or HTTP response indicates success.

***

### status\_code?

> `optional` **status\_code?**: `number`

Defined in: [models.ts:4464](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4464)

Status code reported by the API or worker.

***

### trace\_id?

> `optional` **trace\_id?**: `string` \| `null`

Defined in: [models.ts:4472](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L4472)

Trace id reported by the API or worker.
