[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: GroupShuffleSplitJobSendRequestModel\_GroupShuffleSplitAlgorithmParamsModel

Defined in: [models.ts:3863](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3863)

Group Shuffle Split algorithm params configuration supplied in the job request.

## Properties

### n\_splits

> **n\_splits**: `number`

Defined in: [models.ts:3865](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3865)

Number of cross-validation splits.

***

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:3869](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3869)

Random seed used to control reproducibility.

***

### test\_size

> **test\_size**: `number`

Defined in: [models.ts:3867](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L3867)

Requested size or proportion of the test partition.
