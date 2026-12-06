[**ParallelModel TypeScript SDK**](../index.md)

***

# Interface: DecisionTreeClassifierJobSendRequestModel\_DecisionTreeClassifierParamsModel

Defined in: [models.ts:583](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L583)

Decision Tree Classifier params configuration supplied in the job request.

## Properties

### criterion

> **criterion**: `string`

Defined in: [models.ts:585](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L585)

Criterion used to evaluate candidate splits or model quality.

***

### random\_state

> **random\_state**: `number`

Defined in: [models.ts:589](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L589)

Random seed used to control reproducibility.

***

### splitter

> **splitter**: `string`

Defined in: [models.ts:587](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/models.ts#L587)

Strategy used to choose tree splits.
