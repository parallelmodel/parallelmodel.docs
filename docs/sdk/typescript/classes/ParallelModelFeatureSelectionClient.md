[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ParallelModelFeatureSelectionClient

Defined in: [jobs.ts:203](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L203)

Client for submitting Feature Selection jobs and accessing their lifecycle operations and artifacts.

## Extends

- [`ArtifactJobClient`](ArtifactJobClient.md)\<[`ParallelModelFeatureSelectionSendResponseModel`](../interfaces/ParallelModelFeatureSelectionSendResponseModel.md), [`ParallelModelFeatureSelectionCancelResponseModel`](../type-aliases/ParallelModelFeatureSelectionCancelResponseModel.md), [`ParallelModelFeatureSelectionLogResponseModel`](../interfaces/ParallelModelFeatureSelectionLogResponseModel.md)[], [`ParallelModelFeatureSelectionResultResponseModel`](../interfaces/ParallelModelFeatureSelectionResultResponseModel.md), [`ParallelModelFeatureSelectionExtractResponseModel`](../interfaces/ParallelModelFeatureSelectionExtractResponseModel.md), [`ParallelModelFeatureSelectionStatusResponseModel`](../type-aliases/ParallelModelFeatureSelectionStatusResponseModel.md)\>

## Constructors

### Constructor

> **new ParallelModelFeatureSelectionClient**(`transport`): `ParallelModelFeatureSelectionClient`

Defined in: [jobs.ts:209](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L209)

Creates a ParallelModelFeatureSelectionClient instance.

#### Parameters

##### transport

[`Transport`](Transport.md)

Shared HTTP transport and authentication context.

#### Returns

`ParallelModelFeatureSelectionClient`

#### Overrides

[`ArtifactJobClient`](ArtifactJobClient.md).[`constructor`](ArtifactJobClient.md#constructor)

## Properties

### dataset

> `readonly` **dataset**: `boolean` = `false`

Defined in: [jobs.ts:24](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L24)

Whether to use dataset-specific result and artifact routes.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`dataset`](ArtifactJobClient.md#dataset)

***

### eventType

> `readonly` **eventType**: `string`

Defined in: [jobs.ts:24](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L24)

Artifact event identifier; defaults to the job client's configured event type when applicable.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`eventType`](ArtifactJobClient.md#eventtype)

***

### module

> `readonly` **module**: `string`

Defined in: [jobs.ts:24](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L24)

API module or pipeline module identifier.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`module`](ArtifactJobClient.md#module)

***

### typed

> `readonly` **typed**: `boolean` = `false`

Defined in: [jobs.ts:24](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L24)

Whether selected lifecycle responses receive additional decoding.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`typed`](ArtifactJobClient.md#typed)

## Methods

### cancelAsync()

> **cancelAsync**(`modelId`, `jobId`, `computeSize`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelFeatureSelectionCancelResponseModel`](../type-aliases/ParallelModelFeatureSelectionCancelResponseModel.md)\>

Defined in: [jobs.ts:40](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L40)

Requests cancellation of a remote job.

#### Parameters

##### modelId

`string`

UUID of the ParallelModel model that owns the resource.

##### jobId

`string`

UUID of the remote job.

##### computeSize

`string`

Compute-size identifier used in the job request header.

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<[`ParallelModelFeatureSelectionCancelResponseModel`](../type-aliases/ParallelModelFeatureSelectionCancelResponseModel.md)\>

The job cancellation response data.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`cancelAsync`](ArtifactJobClient.md#cancelasync)

***

### downloadBytesAsync()

> **downloadBytesAsync**(`modelId`, `jobId`, `blobId`, `computeSize`, `inputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<`Uint8Array`\<`ArrayBuffer`\>\>

Defined in: [jobs.ts:78](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L78)

Downloads a stored artifact or blob as a Uint8Array.

#### Parameters

##### modelId

`string`

UUID of the ParallelModel model that owns the resource.

##### jobId

`string`

UUID of the remote job.

##### blobId

`string`

UUID of the stored blob.

##### computeSize

`string`

Compute-size identifier used in the job request header.

##### inputEncryptionKey

`string`

Base64-encoded 32-byte key for the input blob or job artifact.

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<`Uint8Array`\<`ArrayBuffer`\>\>

The downloaded file contents as bytes.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`downloadBytesAsync`](ArtifactJobClient.md#downloadbytesasync)

***

### downloadToStreamAsync()

> **downloadToStreamAsync**(`modelId`, `jobId`, `blobId`, `destination`, `computeSize`, `inputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<`void`\>

Defined in: [jobs.ts:92](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L92)

Streams a job artifact to a writable stream without closing the destination.

#### Parameters

##### modelId

`string`

UUID of the ParallelModel model that owns the resource.

##### jobId

`string`

UUID of the remote job.

##### blobId

`string`

UUID of the stored blob.

##### destination

`WritableStream`\<`Uint8Array`\<`ArrayBufferLike`\>\>

Writable stream receiving the downloaded bytes without being closed by the SDK.

##### computeSize

`string`

Compute-size identifier used in the job request header.

##### inputEncryptionKey

`string`

Base64-encoded 32-byte key for the input blob or job artifact.

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<`void`\>

A promise that resolves when the stream transfer completes.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`downloadToStreamAsync`](ArtifactJobClient.md#downloadtostreamasync)

***

### extractAsync()

> **extractAsync**(`modelId`, `jobId`, `fileName`, `computeSize`, `inputEncryptionKey`, `outputEncryptionKey`, `eventType?`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelFeatureSelectionExtractResponseModel`](../interfaces/ParallelModelFeatureSelectionExtractResponseModel.md)\>

Defined in: [jobs.ts:133](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L133)

Extracts a file from a job artifact into a separately accessible blob.

#### Parameters

##### modelId

`string`

UUID of the ParallelModel model that owns the resource.

##### jobId

`string`

UUID of the remote job.

##### fileName

`string`

File name or artifact name, depending on the operation.

##### computeSize

`string`

Compute-size identifier used in the job request header.

##### inputEncryptionKey

`string`

Base64-encoded 32-byte key for the input blob or job artifact.

##### outputEncryptionKey

`string`

Base64-encoded 32-byte key for the output artifact.

##### eventType?

`string` = `...`

Artifact event identifier; defaults to the job client's configured event type when applicable.

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<[`ParallelModelFeatureSelectionExtractResponseModel`](../interfaces/ParallelModelFeatureSelectionExtractResponseModel.md)\>

The artifact extraction response data.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`extractAsync`](ArtifactJobClient.md#extractasync)

***

### logAsync()

> **logAsync**(`modelId`, `jobId`, `computeSize`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelFeatureSelectionLogResponseModel`](../interfaces/ParallelModelFeatureSelectionLogResponseModel.md)[]\>

Defined in: [jobs.ts:62](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L62)

Retrieves logs emitted by the remote job.

#### Parameters

##### modelId

`string`

UUID of the ParallelModel model that owns the resource.

##### jobId

`string`

UUID of the remote job.

##### computeSize

`string`

Compute-size identifier used in the job request header.

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<[`ParallelModelFeatureSelectionLogResponseModel`](../interfaces/ParallelModelFeatureSelectionLogResponseModel.md)[]\>

The job log response data.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`logAsync`](ArtifactJobClient.md#logasync)

***

### resultAsync()

> **resultAsync**(`modelId`, `jobId`, `computeSize`, `inputEncryptionKey`, `eventType?`, `fileName?`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelFeatureSelectionResultResponseModel`](../interfaces/ParallelModelFeatureSelectionResultResponseModel.md)\>

Defined in: [jobs.ts:118](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L118)

Retrieves the result of a remote job.

#### Parameters

##### modelId

`string`

UUID of the ParallelModel model that owns the resource.

##### jobId

`string`

UUID of the remote job.

##### computeSize

`string`

Compute-size identifier used in the job request header.

##### inputEncryptionKey

`string`

Base64-encoded 32-byte key for the input blob or job artifact.

##### eventType?

`string` = `...`

Artifact event identifier; defaults to the job client's configured event type when applicable.

##### fileName?

`string` = `'result.json'`

File name or artifact name, depending on the operation.

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<[`ParallelModelFeatureSelectionResultResponseModel`](../interfaces/ParallelModelFeatureSelectionResultResponseModel.md)\>

The decoded job result response data.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`resultAsync`](ArtifactJobClient.md#resultasync)

***

### sendAsync()

> **sendAsync**(`modelId`, `request`, `computeSize`, `inputEncryptionKey`, `outputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelFeatureSelectionSendResponseModel`](../interfaces/ParallelModelFeatureSelectionSendResponseModel.md)\>

Defined in: [jobs.ts:222](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L222)

Submits a Feature Selection job using the supplied request, compute size and encryption keys.

#### Parameters

##### modelId

`string`

UUID of the ParallelModel model that owns the resource.

##### request

[`IParallelModelFeatureSelectionSendRequest`](../type-aliases/IParallelModelFeatureSelectionSendRequest.md)

Typed request payload for the operation.

##### computeSize

`string`

Compute-size identifier used in the job request header.

##### inputEncryptionKey

`string`

Base64-encoded 32-byte key for the input blob or job artifact.

##### outputEncryptionKey

`string`

Base64-encoded 32-byte key for the output artifact.

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<[`ParallelModelFeatureSelectionSendResponseModel`](../interfaces/ParallelModelFeatureSelectionSendResponseModel.md)\>

Decoded job submission response; this does not wait for job completion.

***

### statusAsync()

> **statusAsync**(`modelId`, `jobId`, `computeSize`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelFeatureSelectionStatusResponseModel`](../type-aliases/ParallelModelFeatureSelectionStatusResponseModel.md)\>

Defined in: [jobs.ts:51](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L51)

Retrieves the current status of a remote job.

#### Parameters

##### modelId

`string`

UUID of the ParallelModel model that owns the resource.

##### jobId

`string`

UUID of the remote job.

##### computeSize

`string`

Compute-size identifier used in the job request header.

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<[`ParallelModelFeatureSelectionStatusResponseModel`](../type-aliases/ParallelModelFeatureSelectionStatusResponseModel.md)\>

The job status response data.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`statusAsync`](ArtifactJobClient.md#statusasync)
