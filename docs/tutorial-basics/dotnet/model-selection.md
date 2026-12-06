---
title: "05 \u00b7 TrainTestSplit: model selection"
sidebar_position: 5
---

Split into reproducible 80/20 partitions. Stratify binary labels, but disable stratification for continuous regression targets. Do not fit transformations to the test partition.

Create `Workbench.ModelSelection.cs`. The request uses the actual SDK nested DTOs. `SendAsync` reads the input blob with the first key and encrypts the output with the second key.

```csharp
using ParallelModel.Sdk.ML.ModelSelection.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static TrainTestSplitJobSendRequestModel SplitRequest(Guid blob, string[] features, string target, string outputName, bool stratify = true) => new()
    {
        Input = new() { InputBlobId = blob, FeatureColumns = [..features], FileFormat = "csv",
            TargetColumn = target, AlgorithmType = "train_test_split",
            AlgorithmParams = new() { TestSize = 0.2, RandomState = 42, Shuffle = true, Stratify = stratify },
            Evaluation = new() { TestSize = 0.2, RandomState = 42, Shuffle = true, Stratify = stratify }, GenerateGraphs = false },
        Output = new() { Name = outputName, Tags = ["tutorial"] }, RequestTimeoutSeconds = 300
    };

    public async Task<JobOutput> SplitAsync(Guid blob, string[] features, string target, CancellationToken ct, bool stratify = true)
    {
        var request = SplitRequest(blob, features, target, Name("split"), stratify);
        var api = client.ModelSelectionClient;
        var sent = await api.SendAsync(model, request, size, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, "train.csv", "test.csv");
        return output;
    }
}
```

The method extracts the named artifact(s) from the manifest. Inspect them and store their blob IDs. For the split, the train and test IDs are separate and use the same feature order. If the expected basename is absent, inspect the real manifest before adjusting the filename.

Save the following JSON as a command file or POST it to `/api/steps`:

```json
{
  "operation": "split",
  "blob": "YOUR-DATASET-BLOB",
  "features": [
    "x1",
    "x2"
  ],
  "target": "target",
  "stratify": true
}
```
