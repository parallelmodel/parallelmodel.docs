[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: AgglomerativeClusteringJobSendResponseModel

Defined in: [cluster-responses.ts:18](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L18)

Response returned when a Agglomerative Clustering job is submitted.

## Extends

- [`ParallelModelClusterJobSendResponseModel`](ParallelModelClusterJobSendResponseModel.md)\<[`AgglomerativeClusteringPublishedInputModel`](AgglomerativeClusteringPublishedInputModel.md)\>

## Properties

### elapsed\_milliseconds

> **elapsed\_milliseconds**: `number`

Defined in: [cluster-responses.ts:186](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L186)

Reported elapsed execution time in milliseconds.

#### Inherited from

[`ParallelModelClusterJobSendResponseModel`](ParallelModelClusterJobSendResponseModel.md).[`elapsed_milliseconds`](ParallelModelClusterJobSendResponseModel.md#elapsed_milliseconds)

***

### end\_time

> **end\_time**: `string`

Defined in: [cluster-responses.ts:184](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L184)

Reported operation end timestamp.

#### Inherited from

[`ParallelModelClusterJobSendResponseModel`](ParallelModelClusterJobSendResponseModel.md).[`end_time`](ParallelModelClusterJobSendResponseModel.md#end_time)

***

### job\_id

> **job\_id**: `string`

Defined in: [cluster-responses.ts:196](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L196)

Identifier of the remote job.

#### Inherited from

[`ParallelModelClusterJobSendResponseModel`](ParallelModelClusterJobSendResponseModel.md).[`job_id`](ParallelModelClusterJobSendResponseModel.md#job_id)

***

### send\_request\_model

> **send\_request\_model**: [`ParallelModelClusterPublishedRequestModel`](ParallelModelClusterPublishedRequestModel.md)\<[`AgglomerativeClusteringPublishedInputModel`](AgglomerativeClusteringPublishedInputModel.md)\>

Defined in: [cluster-responses.ts:204](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L204)

Published job request returned by the API.

#### Inherited from

[`ParallelModelClusterJobSendResponseModel`](ParallelModelClusterJobSendResponseModel.md).[`send_request_model`](ParallelModelClusterJobSendResponseModel.md#send_request_model)

***

### start\_time

> **start\_time**: `string`

Defined in: [cluster-responses.ts:182](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L182)

Reported operation start timestamp.

#### Inherited from

[`ParallelModelClusterJobSendResponseModel`](ParallelModelClusterJobSendResponseModel.md).[`start_time`](ParallelModelClusterJobSendResponseModel.md#start_time)

***

### status

> **status**: `string`

Defined in: [cluster-responses.ts:198](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L198)

Reported status of the resource, job, or operation.

#### Inherited from

[`ParallelModelClusterJobSendResponseModel`](ParallelModelClusterJobSendResponseModel.md).[`status`](ParallelModelClusterJobSendResponseModel.md#status)

***

### subscription

> **subscription**: `string`

Defined in: [cluster-responses.ts:202](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L202)

Messaging subscription associated with the job.

#### Inherited from

[`ParallelModelClusterJobSendResponseModel`](ParallelModelClusterJobSendResponseModel.md).[`subscription`](ParallelModelClusterJobSendResponseModel.md#subscription)

***

### topic

> **topic**: `string`

Defined in: [cluster-responses.ts:200](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L200)

Messaging topic associated with the job.

#### Inherited from

[`ParallelModelClusterJobSendResponseModel`](ParallelModelClusterJobSendResponseModel.md).[`topic`](ParallelModelClusterJobSendResponseModel.md#topic)
