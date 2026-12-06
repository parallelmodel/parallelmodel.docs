[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: ParallelModelClusterClient

Defined in: [jobs.ts:296](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L296)

Client for submitting Cluster jobs and accessing their lifecycle operations and artifacts.

## Remarks

Train-only overloads take a training and output key. Train/test overloads also require a test key.

## Extends

- [`ArtifactJobClient`](ArtifactJobClient.md)\<[`ParallelModelClusterJobSendResponseModel`](../interfaces/ParallelModelClusterJobSendResponseModel.md)\<`unknown`\>, `unknown`, [`ParallelModelClusterJobLogResponseModel`](../interfaces/ParallelModelClusterJobLogResponseModel.md)[], `unknown`, [`ParallelModelClusterJobExtractResponseModel`](../interfaces/ParallelModelClusterJobExtractResponseModel.md), [`ParallelModelClusterJobStatusResponseModel`](../interfaces/ParallelModelClusterJobStatusResponseModel.md)\>

## Constructors

### Constructor

> **new ParallelModelClusterClient**(`transport`): `ParallelModelClusterClient`

Defined in: [jobs.ts:306](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L306)

Creates a ParallelModelClusterClient instance.

#### Parameters

##### transport

[`Transport`](Transport.md)

Shared HTTP transport and authentication context.

#### Returns

`ParallelModelClusterClient`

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

> **cancelAsync**(`modelId`, `jobId`, `computeSize`, `timeout?`, `signal?`): `Promise`\<`unknown`\>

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

`Promise`\<`unknown`\>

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

> **extractAsync**(`modelId`, `jobId`, `fileName`, `computeSize`, `inputEncryptionKey`, `outputEncryptionKey`, `eventType?`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelClusterJobExtractResponseModel`](../interfaces/ParallelModelClusterJobExtractResponseModel.md)\>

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

`Promise`\<[`ParallelModelClusterJobExtractResponseModel`](../interfaces/ParallelModelClusterJobExtractResponseModel.md)\>

The artifact extraction response data.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`extractAsync`](ArtifactJobClient.md#extractasync)

***

### logAsync()

> **logAsync**(`modelId`, `jobId`, `computeSize`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelClusterJobLogResponseModel`](../interfaces/ParallelModelClusterJobLogResponseModel.md)[]\>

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

`Promise`\<[`ParallelModelClusterJobLogResponseModel`](../interfaces/ParallelModelClusterJobLogResponseModel.md)[]\>

The job log response data.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`logAsync`](ArtifactJobClient.md#logasync)

***

### resultAsync()

> **resultAsync**(`modelId`, `jobId`, `computeSize`, `inputEncryptionKey`, `eventType?`, `fileName?`, `timeout?`, `signal?`): `Promise`\<`unknown`\>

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

`Promise`\<`unknown`\>

The decoded job result response data.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`resultAsync`](ArtifactJobClient.md#resultasync)

***

### sendAsync()

Submits a Cluster job using the supplied request, compute size and encryption keys.

#### Param

**modelId**

UUID of the ParallelModel model that owns the resource.

#### Param

**request**

Typed request payload for the operation.

#### Param

**computeSize**

Compute-size identifier used in the job request header.

#### Param

**trainEncryptionKey**

Base64-encoded 32-byte key for the training dataset.

#### Param

**secondKey**

Test key for train/test requests, otherwise the output key.

#### Param

**outputOrTimeout**

Output key for train/test requests, otherwise the request timeout.

#### Param

**timeoutOrSignal**

Request timeout for train/test requests, otherwise an abort signal.

#### Param

**signal**

Optional abort signal used to cancel local waiting or HTTP requests.

#### Call Signature

> **sendAsync**(`modelId`, `request`, `computeSize`, `trainEncryptionKey`, `outputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`AgglomerativeClusteringJobSendResponseModel`](../interfaces/AgglomerativeClusteringJobSendResponseModel.md)\>

Defined in: [jobs.ts:321](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L321)

Submits a Agglomerative Clustering job using the supplied request, compute size and encryption keys.

##### Parameters

###### modelId

`string`

UUID of the ParallelModel model that owns the resource.

###### request

[`AgglomerativeClusteringJobSendRequestModel`](../interfaces/AgglomerativeClusteringJobSendRequestModel.md)

Typed request payload for the operation.

###### computeSize

`string`

Compute-size identifier used in the job request header.

###### trainEncryptionKey

`string`

Base64-encoded 32-byte key for the training dataset.

###### outputEncryptionKey

`string`

Base64-encoded 32-byte key for the output artifact.

###### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

###### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

##### Returns

`Promise`\<[`AgglomerativeClusteringJobSendResponseModel`](../interfaces/AgglomerativeClusteringJobSendResponseModel.md)\>

Decoded job submission response; this does not wait for job completion.

#### Call Signature

> **sendAsync**(`modelId`, `request`, `computeSize`, `trainEncryptionKey`, `outputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`DBSCANJobSendResponseModel`](../interfaces/DBSCANJobSendResponseModel.md)\>

Defined in: [jobs.ts:335](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L335)

Submits a DBSCAN job using the supplied request, compute size and encryption keys.

##### Parameters

###### modelId

`string`

UUID of the ParallelModel model that owns the resource.

###### request

[`DBSCANJobSendRequestModel`](../interfaces/DBSCANJobSendRequestModel.md)

Typed request payload for the operation.

###### computeSize

`string`

Compute-size identifier used in the job request header.

###### trainEncryptionKey

`string`

Base64-encoded 32-byte key for the training dataset.

###### outputEncryptionKey

`string`

Base64-encoded 32-byte key for the output artifact.

###### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

###### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

##### Returns

`Promise`\<[`DBSCANJobSendResponseModel`](../interfaces/DBSCANJobSendResponseModel.md)\>

Decoded job submission response; this does not wait for job completion.

#### Call Signature

> **sendAsync**(`modelId`, `request`, `computeSize`, `trainEncryptionKey`, `outputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`HDBSCANJobSendResponseModel`](../interfaces/HDBSCANJobSendResponseModel.md)\>

Defined in: [jobs.ts:349](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L349)

Submits a HDBSCAN job using the supplied request, compute size and encryption keys.

##### Parameters

###### modelId

`string`

UUID of the ParallelModel model that owns the resource.

###### request

[`HDBSCANJobSendRequestModel`](../interfaces/HDBSCANJobSendRequestModel.md)

Typed request payload for the operation.

###### computeSize

`string`

Compute-size identifier used in the job request header.

###### trainEncryptionKey

`string`

Base64-encoded 32-byte key for the training dataset.

###### outputEncryptionKey

`string`

Base64-encoded 32-byte key for the output artifact.

###### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

###### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

##### Returns

`Promise`\<[`HDBSCANJobSendResponseModel`](../interfaces/HDBSCANJobSendResponseModel.md)\>

Decoded job submission response; this does not wait for job completion.

#### Call Signature

> **sendAsync**(`modelId`, `request`, `computeSize`, `trainEncryptionKey`, `outputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`OPTICSJobSendResponseModel`](../interfaces/OPTICSJobSendResponseModel.md)\>

Defined in: [jobs.ts:363](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L363)

Submits a OPTICS job using the supplied request, compute size and encryption keys.

##### Parameters

###### modelId

`string`

UUID of the ParallelModel model that owns the resource.

###### request

[`OPTICSJobSendRequestModel`](../interfaces/OPTICSJobSendRequestModel.md)

Typed request payload for the operation.

###### computeSize

`string`

Compute-size identifier used in the job request header.

###### trainEncryptionKey

`string`

Base64-encoded 32-byte key for the training dataset.

###### outputEncryptionKey

`string`

Base64-encoded 32-byte key for the output artifact.

###### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

###### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

##### Returns

`Promise`\<[`OPTICSJobSendResponseModel`](../interfaces/OPTICSJobSendResponseModel.md)\>

Decoded job submission response; this does not wait for job completion.

#### Call Signature

> **sendAsync**(`modelId`, `request`, `computeSize`, `trainEncryptionKey`, `outputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`SpectralClusteringJobSendResponseModel`](../interfaces/SpectralClusteringJobSendResponseModel.md)\>

Defined in: [jobs.ts:377](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L377)

Submits a Spectral Clustering job using the supplied request, compute size and encryption keys.

##### Parameters

###### modelId

`string`

UUID of the ParallelModel model that owns the resource.

###### request

[`SpectralClusteringJobSendRequestModel`](../interfaces/SpectralClusteringJobSendRequestModel.md)

Typed request payload for the operation.

###### computeSize

`string`

Compute-size identifier used in the job request header.

###### trainEncryptionKey

`string`

Base64-encoded 32-byte key for the training dataset.

###### outputEncryptionKey

`string`

Base64-encoded 32-byte key for the output artifact.

###### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

###### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

##### Returns

`Promise`\<[`SpectralClusteringJobSendResponseModel`](../interfaces/SpectralClusteringJobSendResponseModel.md)\>

Decoded job submission response; this does not wait for job completion.

#### Call Signature

> **sendAsync**(`modelId`, `request`, `computeSize`, `trainEncryptionKey`, `testEncryptionKey`, `outputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`AffinityPropagationJobSendResponseModel`](../interfaces/AffinityPropagationJobSendResponseModel.md)\>

Defined in: [jobs.ts:392](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L392)

Submits a Affinity Propagation job using the supplied request, compute size and encryption keys.

##### Parameters

###### modelId

`string`

UUID of the ParallelModel model that owns the resource.

###### request

[`AffinityPropagationJobSendRequestModel`](../interfaces/AffinityPropagationJobSendRequestModel.md)

Typed request payload for the operation.

###### computeSize

`string`

Compute-size identifier used in the job request header.

###### trainEncryptionKey

`string`

Base64-encoded 32-byte key for the training dataset.

###### testEncryptionKey

`string`

Base64-encoded 32-byte key for the test dataset.

###### outputEncryptionKey

`string`

Base64-encoded 32-byte key for the output artifact.

###### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

###### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

##### Returns

`Promise`\<[`AffinityPropagationJobSendResponseModel`](../interfaces/AffinityPropagationJobSendResponseModel.md)\>

Decoded job submission response; this does not wait for job completion.

#### Call Signature

> **sendAsync**(`modelId`, `request`, `computeSize`, `trainEncryptionKey`, `testEncryptionKey`, `outputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`BirchJobSendResponseModel`](../interfaces/BirchJobSendResponseModel.md)\>

Defined in: [jobs.ts:407](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L407)

Submits a Birch job using the supplied request, compute size and encryption keys.

##### Parameters

###### modelId

`string`

UUID of the ParallelModel model that owns the resource.

###### request

[`BirchJobSendRequestModel`](../interfaces/BirchJobSendRequestModel.md)

Typed request payload for the operation.

###### computeSize

`string`

Compute-size identifier used in the job request header.

###### trainEncryptionKey

`string`

Base64-encoded 32-byte key for the training dataset.

###### testEncryptionKey

`string`

Base64-encoded 32-byte key for the test dataset.

###### outputEncryptionKey

`string`

Base64-encoded 32-byte key for the output artifact.

###### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

###### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

##### Returns

`Promise`\<[`BirchJobSendResponseModel`](../interfaces/BirchJobSendResponseModel.md)\>

Decoded job submission response; this does not wait for job completion.

#### Call Signature

> **sendAsync**(`modelId`, `request`, `computeSize`, `trainEncryptionKey`, `testEncryptionKey`, `outputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`BisectingKMeansJobSendResponseModel`](../interfaces/BisectingKMeansJobSendResponseModel.md)\>

Defined in: [jobs.ts:422](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L422)

Submits a Bisecting K Means job using the supplied request, compute size and encryption keys.

##### Parameters

###### modelId

`string`

UUID of the ParallelModel model that owns the resource.

###### request

[`BisectingKMeansJobSendRequestModel`](../interfaces/BisectingKMeansJobSendRequestModel.md)

Typed request payload for the operation.

###### computeSize

`string`

Compute-size identifier used in the job request header.

###### trainEncryptionKey

`string`

Base64-encoded 32-byte key for the training dataset.

###### testEncryptionKey

`string`

Base64-encoded 32-byte key for the test dataset.

###### outputEncryptionKey

`string`

Base64-encoded 32-byte key for the output artifact.

###### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

###### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

##### Returns

`Promise`\<[`BisectingKMeansJobSendResponseModel`](../interfaces/BisectingKMeansJobSendResponseModel.md)\>

Decoded job submission response; this does not wait for job completion.

#### Call Signature

> **sendAsync**(`modelId`, `request`, `computeSize`, `trainEncryptionKey`, `testEncryptionKey`, `outputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`KMeansJobSendResponseModel`](../interfaces/KMeansJobSendResponseModel.md)\>

Defined in: [jobs.ts:437](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L437)

Submits a K Means job using the supplied request, compute size and encryption keys.

##### Parameters

###### modelId

`string`

UUID of the ParallelModel model that owns the resource.

###### request

[`KMeansJobSendRequestModel`](../interfaces/KMeansJobSendRequestModel.md)

Typed request payload for the operation.

###### computeSize

`string`

Compute-size identifier used in the job request header.

###### trainEncryptionKey

`string`

Base64-encoded 32-byte key for the training dataset.

###### testEncryptionKey

`string`

Base64-encoded 32-byte key for the test dataset.

###### outputEncryptionKey

`string`

Base64-encoded 32-byte key for the output artifact.

###### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

###### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

##### Returns

`Promise`\<[`KMeansJobSendResponseModel`](../interfaces/KMeansJobSendResponseModel.md)\>

Decoded job submission response; this does not wait for job completion.

#### Call Signature

> **sendAsync**(`modelId`, `request`, `computeSize`, `trainEncryptionKey`, `testEncryptionKey`, `outputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`MeanShiftJobSendResponseModel`](../interfaces/MeanShiftJobSendResponseModel.md)\>

Defined in: [jobs.ts:452](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L452)

Submits a Mean Shift job using the supplied request, compute size and encryption keys.

##### Parameters

###### modelId

`string`

UUID of the ParallelModel model that owns the resource.

###### request

[`MeanShiftJobSendRequestModel`](../interfaces/MeanShiftJobSendRequestModel.md)

Typed request payload for the operation.

###### computeSize

`string`

Compute-size identifier used in the job request header.

###### trainEncryptionKey

`string`

Base64-encoded 32-byte key for the training dataset.

###### testEncryptionKey

`string`

Base64-encoded 32-byte key for the test dataset.

###### outputEncryptionKey

`string`

Base64-encoded 32-byte key for the output artifact.

###### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

###### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

##### Returns

`Promise`\<[`MeanShiftJobSendResponseModel`](../interfaces/MeanShiftJobSendResponseModel.md)\>

Decoded job submission response; this does not wait for job completion.

#### Call Signature

> **sendAsync**(`modelId`, `request`, `computeSize`, `trainEncryptionKey`, `testEncryptionKey`, `outputEncryptionKey`, `timeout?`, `signal?`): `Promise`\<[`MiniBatchKMeansJobSendResponseModel`](../interfaces/MiniBatchKMeansJobSendResponseModel.md)\>

Defined in: [jobs.ts:467](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/jobs.ts#L467)

Submits a Mini Batch K Means job using the supplied request, compute size and encryption keys.

##### Parameters

###### modelId

`string`

UUID of the ParallelModel model that owns the resource.

###### request

[`MiniBatchKMeansJobSendRequestModel`](../interfaces/MiniBatchKMeansJobSendRequestModel.md)

Typed request payload for the operation.

###### computeSize

`string`

Compute-size identifier used in the job request header.

###### trainEncryptionKey

`string`

Base64-encoded 32-byte key for the training dataset.

###### testEncryptionKey

`string`

Base64-encoded 32-byte key for the test dataset.

###### outputEncryptionKey

`string`

Base64-encoded 32-byte key for the output artifact.

###### timeout?

`number`

HTTP request timeout in milliseconds; omit to use the transport default.

###### signal?

`AbortSignal`

Optional abort signal used to cancel local waiting or HTTP requests.

##### Returns

`Promise`\<[`MiniBatchKMeansJobSendResponseModel`](../interfaces/MiniBatchKMeansJobSendResponseModel.md)\>

Decoded job submission response; this does not wait for job completion.

***

### statusAsync()

> **statusAsync**(`modelId`, `jobId`, `computeSize`, `timeout?`, `signal?`): `Promise`\<[`ParallelModelClusterJobStatusResponseModel`](../interfaces/ParallelModelClusterJobStatusResponseModel.md)\>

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

`Promise`\<[`ParallelModelClusterJobStatusResponseModel`](../interfaces/ParallelModelClusterJobStatusResponseModel.md)\>

The job status response data.

#### Inherited from

[`ArtifactJobClient`](ArtifactJobClient.md).[`statusAsync`](ArtifactJobClient.md#statusasync)
