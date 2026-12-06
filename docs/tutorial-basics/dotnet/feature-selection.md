---
title: "11 \u00b7 SelectKBest: feature selection"
sidebar_position: 11
---

Select one feature using the supervised classification F-score. Inspect the selected feature names rather than assuming the first column won. The target is required and must not be included among features.

Create `Workbench.FeatureSelection.cs`. The request uses the actual SDK nested DTOs. `SendAsync` reads the input blob with the first key and encrypts the output with the second key.

```csharp
using ParallelModel.Sdk.ML.FeatureSelection.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static SelectKBestJobSendRequestModel SelectRequest(Guid blob, string[] features, string target, string outputName) => new()
    {
        Input = new() { InputBlobId = blob, FileFormat = "csv", DataType = "numeric", FeatureColumns = [..features],
            AlgorithmType = "SelectKBest", AlgorithmParams = new() { ScoreFunc = "f_classif", K = 1 }, TargetColumn = target,
            Evaluation = new() { TestSize = 0.2, RandomState = 42, Shuffle = true, Stratify = true }, GenerateGraphs = false },
        Output = new() { Name = outputName, Tags = ["tutorial"] }, RequestTimeoutSeconds = 300
    };

    public async Task<JobOutput> SelectAsync(Guid blob, string[] features, string target, CancellationToken ct, string? artifact = null)
    {
        var request = SelectRequest(blob, features, target, Name("select"));
        var api = client.FeatureSelectionClient;
        var sent = await api.SendAsync(model, request, size, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, artifact is null ? [] : [artifact]);
        return output;
    }
}
```

First run with no `artifact` to inspect the returned `files` list. To extract, use a real basename from that manifest. Avoid resubmitting just to extract: use the module's `ExtractAsync` with the returned job ID and full listed path, e.g. in a trusted console session:

```csharp
// Use a previously completed job and exact manifest path.
// Inside Workbench, with jobId, path and ct supplied:
var extracted = await client.FeatureSelectionClient.ExtractAsync(model, jobId, path, size, key, key,
    timeout: HttpTimeout, cancellationToken: ct);
```

For the console or HTTP API, use the `read-job` command from [job lifecycle](./job-lifecycle.md#inspect-or-extract-an-existing-completed-job) with the original job ID, module name and exact artifact path. The optional `artifact` argument extracts during a new run only when the filename is known in advance. Do not use a guessed output schema.

Save the following JSON as a command file or POST it to `/api/steps`:

```json
{
  "operation": "select",
  "blob": "YOUR-DATASET-BLOB",
  "features": [
    "x1",
    "x2"
  ],
  "target": "target"
}
```
