[**ParallelModel TypeScript SDK**](../index.md)

***

# Enumeration: PipelinePredictionInputKind

Defined in: [pipeline.ts:74](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L74)

Indicates whether prediction inputs are raw or already transformed.

## Enumeration Members

### Raw

> **Raw**: `"Raw"`

Defined in: [pipeline.ts:78](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L78)

Raw feature values, allowed only when the trained model accepts them.

***

### Transformed

> **Transformed**: `"Transformed"`

Defined in: [pipeline.ts:76](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L76)

Input values already expressed in the trained feature schema.
