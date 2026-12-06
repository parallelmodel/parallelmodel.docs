[**ParallelModel TypeScript SDK**](../index.md)

***

# Enumeration: PipelineStepKind

Defined in: pipeline.ts:34

Categories of pipeline steps used to validate execution order.

## Enumeration Members

### Dataset

> **Dataset**: `"Dataset"`

Defined in: pipeline.ts:42

The complete dataset before partitioning.

***

### Prediction

> **Prediction**: `"Prediction"`

Defined in: pipeline.ts:44

Prediction step kind.

***

### Selection

> **Selection**: `"Selection"`

Defined in: pipeline.ts:36

Selection step kind.

***

### Training

> **Training**: `"Training"`

Defined in: pipeline.ts:40

Standard training mode; independent partition fitting is prohibited.

***

### Transformation

> **Transformation**: `"Transformation"`

Defined in: pipeline.ts:38

Transformation step kind.
