[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ParallelModelModelClient

Defined in: [shared.ts:5](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/shared.ts#L5)

Manages model resources through the authentication API.

## Constructors

### Constructor

> **new ParallelModelModelClient**(`transport`): `ParallelModelModelClient`

Defined in: [shared.ts:11](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/shared.ts#L11)

Creates a ParallelModelModelClient instance.

#### Parameters

##### transport

[`Transport`](Transport.md)

Shared HTTP transport and authentication context.

#### Returns

`ParallelModelModelClient`

## Methods

### createAsync()

> **createAsync**(`request`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelModelResponseModel`](../interfaces/ParallelModelModelResponseModel.md)\>

Defined in: [shared.ts:20](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/shared.ts#L20)

Creates a model with defaults for type, environment, status, live flag and access types, overridden by the request.

#### Parameters

##### request

[`ParallelModelCreateRequestModel`](../interfaces/ParallelModelCreateRequestModel.md)

Typed request payload for the operation.

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<[`ParallelModelModelResponseModel`](../interfaces/ParallelModelModelResponseModel.md)\>

The created model resource metadata.

***

### deleteAsync()

> **deleteAsync**(`modelId`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelResponse`](../interfaces/ParallelModelResponse.md)\<`unknown`\>\>

Defined in: [shared.ts:47](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/shared.ts#L47)

Deletes the specified model through the authentication API.

#### Parameters

##### modelId

`string`

UUID of the ParallelModel model that owns the resource.

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<[`ParallelModelResponse`](../interfaces/ParallelModelResponse.md)\<`unknown`\>\>

The decoded HTTP response envelope.

***

### getAllAsync()

> **getAllAsync**(`includeDeleted?`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelGetAllResponseModel`](../interfaces/ParallelModelGetAllResponseModel.md)\>

Defined in: [shared.ts:38](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/shared.ts#L38)

Retrieves model resources, optionally including deleted entries.

#### Parameters

##### includeDeleted?

`boolean` = `false`

Whether deleted models are included in the response.

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<[`ParallelModelGetAllResponseModel`](../interfaces/ParallelModelGetAllResponseModel.md)\>

The model collection returned by the API.

***

### getAsync()

> **getAsync**(`modelId`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelModelResponseModel`](../interfaces/ParallelModelModelResponseModel.md)\>

Defined in: [shared.ts:29](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/shared.ts#L29)

Retrieves the specified model through the authentication API.

#### Parameters

##### modelId

`string`

UUID of the ParallelModel model that owns the resource.

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<[`ParallelModelModelResponseModel`](../interfaces/ParallelModelModelResponseModel.md)\>

The requested model metadata.
