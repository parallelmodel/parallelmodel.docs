[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: ExtraTreeRegressorJobSendRequestModel\_ExtraTreeRegressorParamsModel

Defined in: [models.ts:523](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L523)

Extra Tree Regressor params configuration supplied in the job request.

## Properties

### criterion

> **criterion**: `string`

Defined in: [models.ts:525](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L525)

Criterion used to evaluate candidate splits or model quality.

***

### max\_features

> **max\_features**: `number`

Defined in: [models.ts:529](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L529)

Maximum number or selection rule for features, as accepted by the algorithm.

***

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:531](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L531)

Random seed used to control reproducibility.

***

### splitter

> **splitter**: `string`

Defined in: [models.ts:527](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L527)

Strategy used to choose tree splits.
