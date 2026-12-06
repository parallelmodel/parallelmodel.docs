[**ParallelModel TypeScript SDK**](../index.md)

***

# Enumeration: PipelineMode

Defined in: pipeline.ts:6

Execution modes governing allowed steps and evaluation readiness.

## Enumeration Members

### DiagnosticTraining

> **DiagnosticTraining**: `"DiagnosticTraining"`

Defined in: pipeline.ts:12

Training mode intended for diagnostic runs, including explicitly enabled independent partition fitting.

***

### PreparationOnly

> **PreparationOnly**: `"PreparationOnly"`

Defined in: pipeline.ts:10

Dataset preparation without training or prediction; transformations require diagnostic opt-in.

***

### Training

> **Training**: `"Training"`

Defined in: pipeline.ts:8

Standard training mode; independent partition fitting is prohibited.
