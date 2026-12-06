[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: StratifiedShuffleSplitJobSendRequestModel\_StratifiedShuffleSplitAlgorithmParamsModel

Defined in: [models.ts:2886](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2886)

Stratified Shuffle Split algorithm params configuration supplied in the job request.

## Properties

### n\_splits

> **n\_splits**: `number`

Defined in: [models.ts:2888](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2888)

Number of cross-validation splits.

***

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:2892](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2892)

Random seed used to control reproducibility.

***

### test\_size

> **test\_size**: `number`

Defined in: [models.ts:2890](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L2890)

Requested size or proportion of the test partition.
