[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelClusterJobLogResponseModel

Defined in: [cluster-responses.ts:172](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L172)

Cluster Job Log Response contract used by the ParallelModel SDK.

## Extends

- [`ParallelModelClusterJobResponseModel`](ParallelModelClusterJobResponseModel.md)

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

### log

> **log**: `string`

Defined in: [cluster-responses.ts:176](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L176)

Log content returned for the job.

***

### start\_time

> **start\_time**: `string`

Defined in: [cluster-responses.ts:182](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L182)

Reported operation start timestamp.

#### Inherited from

[`ParallelModelClusterJobResponseModel`](ParallelModelClusterJobResponseModel.md).[`start_time`](ParallelModelClusterJobResponseModel.md#start_time)

***

### timestamp

> **timestamp**: `string`

Defined in: [cluster-responses.ts:174](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/cluster-responses.ts#L174)

Timestamp associated with the log entry.
