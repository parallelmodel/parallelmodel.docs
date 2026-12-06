---
title: "06 \u00b7 SimpleImputer: impute"
sidebar_position: 6
---

Replace missing numeric values with a mean. Try a copy of points.csv with some feature values blank, but keep targets populated. The standalone operation fits one input independently; it cannot replay the training imputer on a test set.

Create `Workbench.Impute.cs`. The request uses the actual SDK nested DTOs. `SendAsync` reads the input blob with the first key and encrypts the output with the second key.

```csharp
using ParallelModel.Sdk.ML.Impute.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static SimpleImputerJobSendRequestModel ImputeRequest(Guid blob, string[] features, string target, string outputName) => new()
    {
        Input = new() { InputBlobId = blob, ClassifierType = "SimpleImputer",
            ClassifierParams = new() { Strategy = "mean", AddIndicator = false, KeepEmptyFeatures = true },
            DataType = "numeric", FeatureColumns = [..features], FileFormat = "csv", TargetColumn = target,
            MissingTokens = ["", "NA", "NaN", "nan", "null", "?"], KeepOtherColumns = true,
            Evaluation = new() { TestSize = 0.2, RandomState = 42, Shuffle = true }, GenerateGraphs = false },
        Output = new() { Name = outputName, Tags = ["tutorial"] }, RequestTimeoutSeconds = 300
    };

    public async Task<JobOutput> ImputeAsync(Guid blob, string[] features, string target, CancellationToken ct)
    {
        var request = ImputeRequest(blob, features, target, Name("impute"));
        var api = client.ImputeClient;
        var sent = await api.SendAsync(model, request, size, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, "imputed.csv");
        return output;
    }
}
```

The method extracts the named artifact(s) from the manifest. Inspect them and store their blob IDs. For the split, the train and test IDs are separate and use the same feature order. If the expected basename is absent, inspect the real manifest before adjusting the filename.

Save the following JSON as a command file or POST it to `/api/steps`:

```json
{
  "operation": "impute",
  "blob": "YOUR-DATASET-BLOB",
  "features": [
    "x1",
    "x2"
  ],
  "target": "target"
}
```
