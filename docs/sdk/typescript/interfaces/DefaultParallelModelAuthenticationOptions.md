[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: DefaultParallelModelAuthenticationOptions

Defined in: [transport.ts:63](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L63)

Connection, credential, timeout and token-refresh settings for the SDK.

## Properties

### authBaseUri?

> `optional` **authBaseUri?**: `string`

Defined in: [transport.ts:73](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L73)

Base URI of the authentication API.

***

### autoRefreshToken?

> `optional` **autoRefreshToken?**: `boolean`

Defined in: [transport.ts:81](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L81)

Whether cached tokens are refreshed before expiry; defaults to true.

***

### clientId

> **clientId**: `string`

Defined in: [transport.ts:67](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L67)

OAuth client identifier.

***

### clientSecret

> **clientSecret**: `string`

Defined in: [transport.ts:69](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L69)

OAuth client secret; keep confidential and use only in trusted environments.

***

### coreBaseUri?

> `optional` **coreBaseUri?**: `string`

Defined in: [transport.ts:75](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L75)

Base URI of the core API.

***

### fetch?

> `optional` **fetch?**: (`input`, `init?`) => `Promise`\<`Response`\>

Defined in: [transport.ts:89](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L89)

Optional Fetch API implementation used for HTTP requests.

[MDN Reference](https://developer.mozilla.org/docs/Web/API/Window/fetch)

#### Parameters

##### input

`URL` \| `RequestInfo`

##### init?

`RequestInit`

#### Returns

`Promise`\<`Response`\>

***

### grantType?

> `optional` **grantType?**: `string`

Defined in: [transport.ts:71](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L71)

OAuth grant type; defaults to client_credentials.

***

### maxRetries?

> `optional` **maxRetries?**: `number`

Defined in: [transport.ts:79](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L79)

Maximum authentication-request retries; defaults to 3 and must be between 0 and 10.

***

### refreshBeforeExpiry?

> `optional` **refreshBeforeExpiry?**: `number`

Defined in: [transport.ts:85](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L85)

Token refresh lead time in milliseconds; defaults to 60000 and is capped by token lifetime.

***

### region

> **region**: `string`

Defined in: [transport.ts:65](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L65)

ParallelModel region identifier sent with API requests.

***

### retryOnUnauthorized?

> `optional` **retryOnUnauthorized?**: `boolean`

Defined in: [transport.ts:83](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L83)

Whether to refresh the token and retry once after HTTP 401; defaults to true.

***

### scope?

> `optional` **scope?**: `string`

Defined in: [transport.ts:87](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L87)

Space-separated OAuth scopes requested during token exchange.

***

### timeout?

> `optional` **timeout?**: `number`

Defined in: [transport.ts:77](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/transport.ts#L77)

Default HTTP request timeout in milliseconds; defaults to 30000.
