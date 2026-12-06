---
title: "02 \u00b7 Diagnostic transformations and training"
sidebar_position: 2
---

The current SDK explicitly blocks transformations in `Training` mode because the standalone worker APIs fit each partition independently. `PreparationOnly` permits transformations without a trainer. `DiagnosticTraining` permits a trainer after transformations, but this is a workflow integration test, not valid independent evaluation. Enable `AllowIndependentPartitionFitForDiagnostics` only for these modes. Never label these models as raw-inference-ready.

Create `Workbench.Diagnostic.cs`:

```csharp
using ParallelModel.Sdk.ML.Pipeline;
using ParallelModel.Sdk.ML.Pipeline.Models;
using ParallelModel.Sdk.ML.Impute.Models.Requests;
using ParallelModel.Sdk.ML.Preprocessing.Models.Requests;

namespace Tutorial;

public sealed partial class Workbench
{
    public async Task<object> DiagnosticAsync(CancellationToken ct, bool train = false)
    {
        var steps = new List<IPipelineStep>
        {
            PipelineSteps.DatasetGenerate("scikit-learn", "make_classification", Generator(), dataKind: PipelineDataKind.Numeric),
            Selection(),
            PipelineSteps.Impute<SimpleImputerJobSendRequestModel>((part, name) =>
                ImputeRequest(part.BlobId, part.FeatureColumns.ToArray(), part.TargetColumn!, name)),
            PipelineSteps.Preprocessing<StandardScalerJobSendRequestModel>((part, name) =>
                ScaleRequest(part.BlobId, part.FeatureColumns.ToArray(), part.TargetColumn!, name))
        };
        if (train) steps.Add(Trainer("tree"));
        var mode = train ? PipelineMode.DiagnosticTraining : PipelineMode.PreparationOnly;
        var run = await client.PipelineClient.Create(model, Options(mode))
            .Configure(steps.ToArray()).RunAsync(Observe(), ct);
        return Summary(run);
    }
}
```

`imputed.csv` and `transformed.csv` are the default artifacts expected by their pipeline factories. The model selection factory passes actual schema and the SDK transfers new blob IDs automatically. If a worker changes the schema, the pipeline must be stopped or supplied a verified schema resolver. Do not assume two partitions learned compatible transforms.

## Other supported transformation factories

| Factory | Required contract |
| --- | --- |
| `FeatureExtraction<TRequest>` | Exact output artifact plus schema resolver |
| `Decomposition<TRequest>` | Exact output artifact plus schema resolver |
| `RandomProjection<TRequest>` | Exact output artifact plus schema resolver |
| `FeatureSelection<TRequest>` | Exact output artifact plus schema resolver |
| `Impute<TRequest>` | Default imputed.csv; optional schema resolver |
| `Preprocessing<TRequest>` | Default transformed.csv; optional schema resolver |

For schema-changing operations the callback is `Func<PipelineJobResult, (IReadOnlyList<string> FeatureColumns, string? TargetColumn, PipelineDataKind DataKind)>`. Use the standalone operation first to learn the actual result manifest, then implement a resolver that reads the reported output columns and validates label preservation. The two partitions must resolve to identical ordered feature names. Do not invent the schema or use the input feature names after projection, selection or vectorization. Text transformations also require the appropriate text dataset. The supplied source does not establish a live artifact schema for every algorithm, so no guessed resolver is included.

Run the preparation-only or diagnostic training path using these command bodies (console or `/api/steps`):

```json
{
  "operation": "diagnostic",
  "diagnosticTrain": false
}
```

```json
{
  "operation": "diagnostic",
  "diagnosticTrain": true
}
```

A diagnostic model may only accept appropriately transformed values. Fitted transformation replay is not supported by the SDK; no raw prediction is demonstrated here. To implement a scientifically valid transformed pipeline, introduce a train-fitted transform artifact and a separate transform-only inference/test contract before enabling evaluation.
