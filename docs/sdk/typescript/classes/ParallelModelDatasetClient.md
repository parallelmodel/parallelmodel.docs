[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ParallelModelDatasetClient

Defined in: [jobs.ts:565](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L565)

Client for submitting Dataset jobs and accessing their lifecycle operations and artifacts.

## Extends

- [`JobClient`](JobClient.md)\<[`ParallelModelDatasetSendResponseModel`](../interfaces/ParallelModelDatasetSendResponseModel.md), [`ParallelModelDatasetCancelResponseModel`](../type-aliases/ParallelModelDatasetCancelResponseModel.md), [`ParallelModelDatasetLogResponseModel`](../interfaces/ParallelModelDatasetLogResponseModel.md)[], [`ParallelModelDatasetResultResponseModel`](../interfaces/ParallelModelDatasetResultResponseModel.md), [`ParallelModelDatasetExtractResponseModel`](../interfaces/ParallelModelDatasetExtractResponseModel.md), [`ParallelModelDatasetStatusResponseModel`](../type-aliases/ParallelModelDatasetStatusResponseModel.md)\>

## Constructors

### Constructor

> **new ParallelModelDatasetClient**(`transport`): `ParallelModelDatasetClient`

Defined in: [jobs.ts:571](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L571)

Creates a ParallelModelDatasetClient instance.

#### Parameters

##### transport

[`Transport`](Transport.md)

Shared HTTP transport and authentication context.

#### Returns

`ParallelModelDatasetClient`

#### Overrides

[`JobClient`](JobClient.md).[`constructor`](JobClient.md#constructor)

## Properties

### dataset

> `readonly` **dataset**: `boolean` = `false`

Defined in: [jobs.ts:24](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L24)

Whether to use dataset-specific result and artifact routes.

#### Inherited from

[`JobClient`](JobClient.md).[`dataset`](JobClient.md#dataset)

***

### eventType

> `readonly` **eventType**: `string`

Defined in: [jobs.ts:24](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L24)

Artifact event identifier; defaults to the job client's configured event type when applicable.

#### Inherited from

[`JobClient`](JobClient.md).[`eventType`](JobClient.md#eventtype)

***

### module

> `readonly` **module**: `string`

Defined in: [jobs.ts:24](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L24)

API module or pipeline module identifier.

#### Inherited from

[`JobClient`](JobClient.md).[`module`](JobClient.md#module)

***

### typed

> `readonly` **typed**: `boolean` = `false`

Defined in: [jobs.ts:24](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L24)

Whether selected lifecycle responses receive additional decoding.

#### Inherited from

[`JobClient`](JobClient.md).[`typed`](JobClient.md#typed)

## Methods

### cancelAsync()

> **cancelAsync**(`modelId`, `jobId`, `computeSize`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelDatasetCancelResponseModel`](../type-aliases/ParallelModelDatasetCancelResponseModel.md)\>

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

`Promise`\<[`ParallelModelDatasetCancelResponseModel`](../type-aliases/ParallelModelDatasetCancelResponseModel.md)\>

The job cancellation response data.

#### Inherited from

[`JobClient`](JobClient.md).[`cancelAsync`](JobClient.md#cancelasync)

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

[`JobClient`](JobClient.md).[`downloadBytesAsync`](JobClient.md#downloadbytesasync)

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

[`JobClient`](JobClient.md).[`downloadToStreamAsync`](JobClient.md#downloadtostreamasync)

***

### extractAsync()

> **extractAsync**(`modelId`, `jobId`, `filePath`, `computeSize`, `inputEncryptionKey`, `outputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelDatasetExtractResponseModel`](../interfaces/ParallelModelDatasetExtractResponseModel.md)\>

Defined in: [jobs.ts:610](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L610)

Extracts a file from a job artifact into a separately accessible blob.

#### Parameters

##### modelId

`string`

UUID of the ParallelModel model that owns the resource.

##### jobId

`string`

UUID of the remote job.

##### filePath

`string`

Path of the file within the dataset artifact.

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

`Promise`\<[`ParallelModelDatasetExtractResponseModel`](../interfaces/ParallelModelDatasetExtractResponseModel.md)\>

The artifact extraction response data.

***

### logAsync()

> **logAsync**(`modelId`, `jobId`, `computeSize`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelDatasetLogResponseModel`](../interfaces/ParallelModelDatasetLogResponseModel.md)[]\>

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

`Promise`\<[`ParallelModelDatasetLogResponseModel`](../interfaces/ParallelModelDatasetLogResponseModel.md)[]\>

The job log response data.

#### Inherited from

[`JobClient`](JobClient.md).[`logAsync`](JobClient.md#logasync)

***

### resultAsync()

> **resultAsync**(`modelId`, `jobId`, `computeSize`, `inputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelDatasetResultResponseModel`](../interfaces/ParallelModelDatasetResultResponseModel.md)\>

Defined in: [jobs.ts:596](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L596)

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

##### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

##### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

#### Returns

`Promise`\<[`ParallelModelDatasetResultResponseModel`](../interfaces/ParallelModelDatasetResultResponseModel.md)\>

The decoded job result response data.

***

### sendAsync()

> **sendAsync**\<`T`\>(`modelId`, `request`, `computeSize`, `outputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelDatasetSendResponseModel`](../interfaces/ParallelModelDatasetSendResponseModel.md)\<`T`\>\>

Defined in: [jobs.ts:584](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L584)

Submits a Dataset job using the supplied request, compute size and encryption keys.

#### Type Parameters

##### T

`T`

Type of the decoded response or algorithm parameter object, as specified by the signature.

#### Parameters

##### modelId

`string`

UUID of the ParallelModel model that owns the resource.

##### request

[`ParallelModelDatasetSendRequestModel`](../interfaces/ParallelModelDatasetSendRequestModel.md)\<`T`\>

Typed request payload for the operation.

##### computeSize

`string`

Compute-size identifier used in the job request header.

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

`Promise`\<[`ParallelModelDatasetSendResponseModel`](../interfaces/ParallelModelDatasetSendResponseModel.md)\<`T`\>\>

Decoded job submission response; this does not wait for job completion.

***

### statusAsync()

> **statusAsync**(`modelId`, `jobId`, `computeSize`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelDatasetStatusResponseModel`](../type-aliases/ParallelModelDatasetStatusResponseModel.md)\>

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

`Promise`\<[`ParallelModelDatasetStatusResponseModel`](../type-aliases/ParallelModelDatasetStatusResponseModel.md)\>

The job status response data.

#### Inherited from

[`JobClient`](JobClient.md).[`statusAsync`](JobClient.md#statusasync)
