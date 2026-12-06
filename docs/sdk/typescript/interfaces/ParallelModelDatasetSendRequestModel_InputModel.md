[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ParallelModelDatasetSendRequestModel\_InputModel\<TAlgorithmParams\>

Defined in: [models.ts:2057](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2057)

Dataset Send Request Model Input contract used by the ParallelModel SDK.

## Type Parameters

### TAlgorithmParams

`TAlgorithmParams` = `unknown`

Type of the dataset algorithm parameters.

## Properties

### algorithm\_params?

> `optional` **algorithm\_params?**: `TAlgorithmParams` \| `null`

Defined in: [models.ts:2063](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2063)

Parameters supplied to the dataset algorithm.

***

### algorithm\_type?

> `optional` **algorithm\_type?**: `string` \| `null`

Defined in: [models.ts:2059](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2059)

Identifier of the dataset generation or loading algorithm.

***

### allow\_network?

> `optional` **allow\_network?**: `boolean` \| `null`

Defined in: [models.ts:2065](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2065)

Allow network value for this contract.

***

### input\_blob\_id?

> `optional` **input\_blob\_id?**: `string` \| `null`

Defined in: [models.ts:2067](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2067)

Blob identifier of the input dataset.

***

### input\_encryption\_key?

> `optional` **input\_encryption\_key?**: `string` \| `null`

Defined in: [models.ts:2069](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2069)

Encryption key associated with the input blob.

***

### package\_type?

> `optional` **package\_type?**: `string` \| `null`

Defined in: [models.ts:2061](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2061)

Identifier of the package providing the dataset algorithm.
