[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelDatasetResultResponseModel\_StatsModel

Defined in: [models.ts:1944](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1944)

Dataset Result Response Model Stats contract used by the ParallelModel SDK.

## Properties

### column\_count?

> `optional` **column\_count?**: `number` \| `null`

Defined in: [models.ts:1948](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1948)

Number of dataset columns reported.

***

### feature\_columns?

> `optional` **feature\_columns?**: `string`[] \| `null`

Defined in: [models.ts:1954](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1954)

Ordered names of input feature columns.

***

### feature\_count?

> `optional` **feature\_count?**: `number` \| `null`

Defined in: [models.ts:1950](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1950)

Number of feature columns reported.

***

### file\_format?

> `optional` **file\_format?**: `string` \| `null`

Defined in: [models.ts:1960](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1960)

Format of the input dataset file.

***

### missing\_cell\_count?

> `optional` **missing\_cell\_count?**: `number` \| `null`

Defined in: [models.ts:1958](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1958)

Number of missing dataset cells reported.

***

### row\_count?

> `optional` **row\_count?**: `number` \| `null`

Defined in: [models.ts:1946](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1946)

Number of dataset rows reported.

***

### source\_kind?

> `optional` **source\_kind?**: `string` \| `null`

Defined in: [models.ts:1964](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1964)

Source kind reported by the API or worker.

***

### target\_columns?

> `optional` **target\_columns?**: `string`[] \| `null`

Defined in: [models.ts:1956](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1956)

Names of target or label columns.

***

### target\_count?

> `optional` **target\_count?**: `number` \| `null`

Defined in: [models.ts:1952](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1952)

Number of target columns reported.

***

### task\_type?

> `optional` **task\_type?**: `string` \| `null`

Defined in: [models.ts:1962](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L1962)

Task type reported by the API or worker.
