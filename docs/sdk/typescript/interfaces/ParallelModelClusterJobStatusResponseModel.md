[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelClusterJobStatusResponseModel

Defined in: [cluster-responses.ts:246](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L246)

Cluster Job Status Response contract used by the ParallelModel SDK.

## Extends

- [`ParallelModelClusterJobResponseModel`](ParallelModelClusterJobResponseModel.md)

## Properties

### dead\_letter\_error\_description?

> `optional` **dead\_letter\_error\_description?**: `string` \| `null`

Defined in: [cluster-responses.ts:258](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L258)

Additional error description for a dead-lettered job message.

***

### dead\_letter\_reason?

> `optional` **dead\_letter\_reason?**: `string` \| `null`

Defined in: [cluster-responses.ts:256](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L256)

Reported reason the job message was dead-lettered.

***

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

Defined in: [cluster-responses.ts:248](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L248)

Identifier of the remote job.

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

Defined in: [cluster-responses.ts:250](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L250)

Reported status of the resource, job, or operation.

***

### subscription

> **subscription**: `string`

Defined in: [cluster-responses.ts:254](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L254)

Messaging subscription associated with the job.

***

### topic

> **topic**: `string`

Defined in: [cluster-responses.ts:252](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L252)

Messaging topic associated with the job.
