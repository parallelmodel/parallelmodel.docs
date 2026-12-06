---
title: "03 \u00b7 Pipeline console scenarios"
sidebar_position: 3
---

The shared `GeneratedPipelineAsync`, `UploadedPipelineAsync` and `DiagnosticAsync` methods are already implemented in the previous two lessons. Use the console `Program.cs` from [standalone console setup](../../tutorial-basics/dotnet/console.md). Run the following from the solution root.

## Scenario A: generated dataset

Save `pipeline.json`:

```json
{
  "operation": "pipeline-generate",
  "algorithm": "tree"
}
```

```powershell
dotnet run --project Tutorial.Console -- command pipeline.json
```

The result should contain a succeeded status if all remote operations complete, a dataset blob, training step and model reference. A model is not guaranteed until the joblib artifact has been extracted. A failed run has partial step history and a failure descriptor. Check the actual status rather than matching this illustrative shape.

## Scenario B: uploaded CSV

```powershell
dotnet run --project Tutorial.Console -- pipeline-upload points.csv target tree
```

The SDK reads the CSV schema, splits it, trains and extracts the model. Keep the original file until the pipeline finishes. Change `tree` to `svm`, `naiveBayes`, `neighbors`, `gaussianProcess`, `neuralNetwork`, `ensemble`, or `linearModel` for the compatible numeric classification alternatives. Repeated runs create new artifacts and incur compute/storage use.

## Scenario C: prediction using the returned model

After training, use the standalone `predict.json` command with the model blob and exact schema. For a generated run you may also add a `values` array to the pipeline command to perform the optional final prediction. The raw baseline accepts the original feature schema; diagnostic transforms do not replay fitted preprocessing.

## Scenario D: diagnostic preparation

Save `diagnostic.json` with the `diagnostic` operation and `diagnosticTrain` false (or true for diagnostic training). Run it as a command. Observe each step and its status, without claiming scientifically valid metrics from independently fitted partitions.
