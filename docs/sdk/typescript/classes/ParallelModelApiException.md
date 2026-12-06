[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ParallelModelApiException

Defined in: [transport.ts:20](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L20)

Base error for unsuccessful HTTP responses, retaining the status, response body and headers.

## Extends

- [`ParallelModelException`](ParallelModelException.md)

## Extended by

- [`ParallelModelAuthenticationException`](ParallelModelAuthenticationException.md)
- [`ParallelModelAuthorizationException`](ParallelModelAuthorizationException.md)
- [`ParallelModelValidationException`](ParallelModelValidationException.md)
- [`ParallelModelNotFoundException`](ParallelModelNotFoundException.md)
- [`ParallelModelRateLimitException`](ParallelModelRateLimitException.md)
- [`ParallelModelServerException`](ParallelModelServerException.md)

## Constructors

### Constructor

> **new ParallelModelApiException**(`statusCode`, `body`, `headers`, `message?`): `ParallelModelApiException`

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

`ParallelModelApiException`

#### Overrides

[`ParallelModelException`](ParallelModelException.md).[`constructor`](ParallelModelException.md#constructor)

## Properties

### body

> `readonly` **body**: `unknown`

Defined in: [transport.ts:29](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L29)

HTTP response body or request body, depending on the operation.

***

### headers

> `readonly` **headers**: `Record`\<`string`, `string`\>

Defined in: [transport.ts:29](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L29)

HTTP headers associated with the request or response.

***

### statusCode

> `readonly` **statusCode**: `number`

Defined in: [transport.ts:29](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L29)

HTTP status code returned by the server.

## Accessors

### detail

#### Get Signature

> **get** **detail**(): `string` \| `undefined`

Defined in: [transport.ts:31](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L31)

Returns the detail field of an object response body when present.

##### Returns

`string` \| `undefined`

***

### retryAfter

#### Get Signature

> **get** **retryAfter**(): `string`

Defined in: [transport.ts:33](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L33)

Returns the Retry-After response header when present.

##### Returns

`string`
