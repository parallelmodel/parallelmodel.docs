[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ArtifactJobClient\<S, C, L, R, E, X\>

Defined in: [jobs.ts:104](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L104)

Job client with result retrieval and named artifact extraction operations.

## Extends

- [`JobClient`](JobClient.md)\<`S`, `C`, `L`, `R`, `E`, `X`\>

## Extended by

- [`ParallelModelNeighborsClient`](ParallelModelNeighborsClient.md)
- [`ParallelModelRandomProjectionClient`](ParallelModelRandomProjectionClient.md)
- [`ParallelModelDecompositionClient`](ParallelModelDecompositionClient.md)
- [`ParallelModelFeatureSelectionClient`](ParallelModelFeatureSelectionClient.md)
- [`ParallelModelImputeClient`](ParallelModelImputeClient.md)
- [`ParallelModelLinearModelClient`](ParallelModelLinearModelClient.md)
- [`ParallelModelFeatureExtractionClient`](ParallelModelFeatureExtractionClient.md)
- [`ParallelModelClusterClient`](ParallelModelClusterClient.md)
- [`ParallelModelPreprocessingClient`](ParallelModelPreprocessingClient.md)
- [`ParallelModelSvmClient`](ParallelModelSvmClient.md)
- [`ParallelModelModelSelectionClient`](ParallelModelModelSelectionClient.md)
- [`ParallelModelNaiveBayesClient`](ParallelModelNaiveBayesClient.md)
- [`ParallelModelEnsembleClient`](ParallelModelEnsembleClient.md)
- [`ParallelModelIsotonicClient`](ParallelModelIsotonicClient.md)
- [`ParallelModelGaussianProcessClient`](ParallelModelGaussianProcessClient.md)
- [`ParallelModelTreeClient`](ParallelModelTreeClient.md)
- [`ParallelModelNeuralNetworkClient`](ParallelModelNeuralNetworkClient.md)
- [`ParallelModelKernelRidgeClient`](ParallelModelKernelRidgeClient.md)

## Type Parameters

### S

`S` = `unknown`

Job submission response type.

### C

`C` = `unknown`

Job cancellation response type.

### L

`L` = `unknown`

Job log response type.

### R

`R` = `unknown`

Job result response type.

### E

`E` = `unknown`

Artifact extraction response type.

### X

`X` = `unknown`

Job status response type.

## Constructors

### Constructor

> **new ArtifactJobClient**\<`S`, `C`, `L`, `R`, `E`, `X`\>(`transport`, `module`, `eventType`, `dataset?`, `typed?`): `ArtifactJobClient`\<`S`, `C`, `L`, `R`, `E`, `X`\>

Defined in: [jobs.ts:24](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L24)

Creates a JobClient instance.

#### Parameters

##### transport

[`Transport`](Transport.md)

Shared HTTP transport and authentication context.

##### module

`string`

API module or pipeline module identifier.

##### eventType

`string`

Artifact event identifier; defaults to the job client's configured event type when applicable.

##### dataset?

`boolean` = `false`

Whether to use dataset-specific result and artifact routes.

##### typed?

`boolean` = `false`

Whether selected lifecycle responses receive additional decoding.

#### Returns

`ArtifactJobClient`\<`S`, `C`, `L`, `R`, `E`, `X`\>

#### Inherited from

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

> **cancelAsync**(`modelId`, `jobId`, `computeSize`, `timeout?`, `signal?`): `Promise`\<`C`\>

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

`Promise`\<`C`\>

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

> **extractAsync**(`modelId`, `jobId`, `fileName`, `computeSize`, `inputEncryptionKey`, `outputEncryptionKey`, `eventType?`, `timeout?`, `signal?`): `Promise`\<`E`\>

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

`Promise`\<`E`\>

The artifact extraction response data.

***

### logAsync()

> **logAsync**(`modelId`, `jobId`, `computeSize`, `timeout?`, `signal?`): `Promise`\<`L`\>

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

`Promise`\<`L`\>

The job log response data.

#### Inherited from

[`JobClient`](JobClient.md).[`logAsync`](JobClient.md#logasync)

***

### resultAsync()

> **resultAsync**(`modelId`, `jobId`, `computeSize`, `inputEncryptionKey`, `eventType?`, `fileName?`, `timeout?`, `signal?`): `Promise`\<`R`\>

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

`Promise`\<`R`\>

The decoded job result response data.

***

### statusAsync()

> **statusAsync**(`modelId`, `jobId`, `computeSize`, `timeout?`, `signal?`): `Promise`\<`X`\>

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

`Promise`\<`X`\>

The job status response data.

#### Inherited from

[`JobClient`](JobClient.md).[`statusAsync`](JobClient.md#statusasync)
