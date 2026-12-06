[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ParallelModelAuthenticationException

Defined in: [transport.ts:35](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L35)

API error corresponding to HTTP 401 Unauthorized.

## Extends

- [`ParallelModelApiException`](ParallelModelApiException.md)

## Constructors

### Constructor

> **new ParallelModelAuthenticationException**(`statusCode`, `body`, `headers`, `message?`): `ParallelModelAuthenticationException`

Defined in: [transport.ts:29](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L29)

Creates a ParallelModelApiException instance.

#### Parameters

##### statusCode

`number`

HTTP status code returned by the server.

##### body

`unknown`

HTTP response body or request body, depending on the operation.

##### headers

`Record`\<`string`, `string`\>

HTTP headers associated with the request or response.

##### message?

`string`

Error message to expose to callers.

#### Returns

`ParallelModelAuthenticationException`

#### Inherited from

[`ParallelModelApiException`](ParallelModelApiException.md).[`constructor`](ParallelModelApiException.md#constructor)

## Properties

### body

> `readonly` **body**: `unknown`

Defined in: [transport.ts:29](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L29)

HTTP response body or request body, depending on the operation.

#### Inherited from

[`ParallelModelApiException`](ParallelModelApiException.md).[`body`](ParallelModelApiException.md#body)

***

### headers

> `readonly` **headers**: `Record`\<`string`, `string`\>

Defined in: [transport.ts:29](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L29)

HTTP headers associated with the request or response.

#### Inherited from

[`ParallelModelApiException`](ParallelModelApiException.md).[`headers`](ParallelModelApiException.md#headers)

***

### statusCode

> `readonly` **statusCode**: `number`

Defined in: [transport.ts:29](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L29)

HTTP status code returned by the server.

#### Inherited from

[`ParallelModelApiException`](ParallelModelApiException.md).[`statusCode`](ParallelModelApiException.md#statuscode)

## Accessors

### detail

#### Get Signature

> **get** **detail**(): `string` \| `undefined`

Defined in: [transport.ts:31](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L31)

Returns the detail field of an object response body when present.

##### Returns

`string` \| `undefined`

#### Inherited from

[`ParallelModelApiException`](ParallelModelApiException.md).[`detail`](ParallelModelApiException.md#detail)

***

### retryAfter

#### Get Signature

> **get** **retryAfter**(): `string`

Defined in: [transport.ts:33](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L33)

Returns the Retry-After response header when present.

##### Returns

`string`

#### Inherited from

[`ParallelModelApiException`](ParallelModelApiException.md).[`retryAfter`](ParallelModelApiException.md#retryafter)
