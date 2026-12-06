[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: Transport

Defined in: [transport.ts:194](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L194)

Authenticated HTTP transport for the ParallelModel core and authentication APIs.

## Constructors

### Constructor

> **new Transport**(`options`): `Transport`

Defined in: [transport.ts:204](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L204)

Creates a Transport instance.

#### Parameters

##### options

[`DefaultParallelModelAuthenticationOptions`](../interfaces/DefaultParallelModelAuthenticationOptions.md)

Configuration options for the client or operation.

#### Returns

`Transport`

## Properties

### authentication

> `readonly` **authentication**: [`DefaultParallelModelAuthentication`](DefaultParallelModelAuthentication.md)

Defined in: [transport.ts:198](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L198)

Authentication value for this contract.

***

### options

> `readonly` **options**: `Required`\<[`DefaultParallelModelAuthenticationOptions`](../interfaces/DefaultParallelModelAuthenticationOptions.md)\>

Defined in: [transport.ts:196](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L196)

Configuration options for the client or operation.

## Methods

### authRequest()

> **authRequest**(`method`, `endpoint`, `form?`, `signal?`): `Promise`\<`Response`\>

Defined in: [transport.ts:215](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L215)

Sends an authentication API request with retry handling for transport failures and transient HTTP errors.

#### Parameters

##### method

`string`

HTTP method used for the request.

##### endpoint

`string`

Relative API endpoint path.

##### form?

`URLSearchParams`

Optional URL-encoded authentication request body.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<`Response`\>

The successful authentication API HTTP response.

***

### raw()

> **raw**(`method`, `endpoint`, `body?`, `query?`, `headers?`, `timeout?`, `signal?`, `api?`): `Promise`\<`Response`\>

Defined in: [transport.ts:229](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L229)

Sends an authenticated HTTP request and returns the successful raw Fetch response; retries once after HTTP 401 when configured.

#### Parameters

##### method

`string`

HTTP method used for the request.

##### endpoint

`string`

Relative API endpoint path.

##### body?

`BodyInit`

HTTP response body or request body, depending on the operation.

##### query?

[`Query`](../type-aliases/Query.md)

Optional query-string parameters appended to the endpoint.

##### headers?

`HeadersInit`

HTTP headers associated with the request or response.

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

##### api?

`"core"` \| `"auth"` = `'core'`

API base to target: core or auth.

#### Returns

`Promise`\<`Response`\>

The successful raw HTTP response.

***

### send()

> **send**\<`T`\>(`method`, `endpoint`, `payload?`, `query?`, `headers?`, `timeout?`, `signal?`, `api?`): `Promise`\<[`ParallelModelResponse`](../interfaces/ParallelModelResponse.md)\<`T`\>\>

Defined in: [transport.ts:244](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L244)

Serializes a request payload, sends an authenticated HTTP request and decodes the response envelope.

#### Type Parameters

##### T

`T` = `unknown`

Type of the decoded response or algorithm parameter object, as specified by the signature.

#### Parameters

##### method

`string`

HTTP method used for the request.

##### endpoint

`string`

Relative API endpoint path.

##### payload?

`unknown`

Request data serialized as JSON unless it is FormData.

##### query?

[`Query`](../type-aliases/Query.md)

Optional query-string parameters appended to the endpoint.

##### headers?

`HeadersInit`

HTTP headers associated with the request or response.

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

##### api?

`"core"` \| `"auth"` = `'core'`

API base to target: core or auth.

#### Returns

`Promise`\<[`ParallelModelResponse`](../interfaces/ParallelModelResponse.md)\<`T`\>\>

The decoded HTTP response envelope.
