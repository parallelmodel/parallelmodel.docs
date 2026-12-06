[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: DecisionTreeRegressorJobSendRequestModel\_DecisionTreeRegressorParamsModel

Defined in: [models.ts:450](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L450)

Decision Tree Regressor params configuration supplied in the job request.

## Properties

### criterion

> **criterion**: `string`

Defined in: [models.ts:452](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L452)

Criterion used to evaluate candidate splits or model quality.

***

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:456](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L456)

Random seed used to control reproducibility.

***

### splitter

> **splitter**: `string`

Defined in: [models.ts:454](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L454)

Strategy used to choose tree splits.
