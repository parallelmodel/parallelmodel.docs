[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelClusterJobSendResponseModel\<TInput\>

Defined in: [cluster-responses.ts:194](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L194)

Response returned when a Parallel Model Cluster job is submitted.

## Extends

- [`ParallelModelClusterJobResponseModel`](ParallelModelClusterJobResponseModel.md)

## Extended by

- [`AffinityPropagationJobSendResponseModel`](AffinityPropagationJobSendResponseModel.md)
- [`AgglomerativeClusteringJobSendResponseModel`](AgglomerativeClusteringJobSendResponseModel.md)
- [`BirchJobSendResponseModel`](BirchJobSendResponseModel.md)
- [`BisectingKMeansJobSendResponseModel`](BisectingKMeansJobSendResponseModel.md)
- [`DBSCANJobSendResponseModel`](DBSCANJobSendResponseModel.md)
- [`HDBSCANJobSendResponseModel`](HDBSCANJobSendResponseModel.md)
- [`KMeansJobSendResponseModel`](KMeansJobSendResponseModel.md)
- [`MeanShiftJobSendResponseModel`](MeanShiftJobSendResponseModel.md)
- [`MiniBatchKMeansJobSendResponseModel`](MiniBatchKMeansJobSendResponseModel.md)
- [`OPTICSJobSendResponseModel`](OPTICSJobSendResponseModel.md)
- [`SpectralClusteringJobSendResponseModel`](SpectralClusteringJobSendResponseModel.md)

## Type Parameters

### TInput

`TInput`

Type of the published job input payload.

## Properties

### elapsed\_milliseconds

> **elapsed\_milliseconds**: `number`

Defined in: [cluster-responses.ts:186](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L186)

Reported elapsed execution time in milliseconds.

#### Inherited from

[`ParallelModelClusterJobResponseModel`](ParallelModelClusterJobResponseModel.md).[`elapsed_milliseconds`](ParallelModelClusterJobResponseModel.md#elapsed_milliseconds)

***

### end\_time

> **end\_time**: `string`

Defined in: [cluster-responses.ts:184](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L184)

Reported operation end timestamp.

#### Inherited from

[`ParallelModelClusterJobResponseModel`](ParallelModelClusterJobResponseModel.md).[`end_time`](ParallelModelClusterJobResponseModel.md#end_time)

***

### job\_id

> **job\_id**: `string`

Defined in: [cluster-responses.ts:196](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L196)

Identifier of the remote job.

***

### send\_request\_model

> **send\_request\_model**: [`ParallelModelClusterPublishedRequestModel`](ParallelModelClusterPublishedRequestModel.md)\<`TInput`\>

Defined in: [cluster-responses.ts:204](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L204)

Published job request returned by the API.

***

### start\_time

> **start\_time**: `string`

Defined in: [cluster-responses.ts:182](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L182)

Reported operation start timestamp.

#### Inherited from

[`ParallelModelClusterJobResponseModel`](ParallelModelClusterJobResponseModel.md).[`start_time`](ParallelModelClusterJobResponseModel.md#start_time)

***

### status

> **status**: `string`

Defined in: [cluster-responses.ts:198](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L198)

Reported status of the resource, job, or operation.

***

### subscription

> **subscription**: `string`

Defined in: [cluster-responses.ts:202](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L202)

Messaging subscription associated with the job.

***

### topic

> **topic**: `string`

Defined in: [cluster-responses.ts:200](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L200)

Messaging topic associated with the job.
