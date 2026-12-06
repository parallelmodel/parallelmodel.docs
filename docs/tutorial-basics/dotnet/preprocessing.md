---
title: "07 \u00b7 StandardScaler: preprocessing"
sidebar_position: 7
---

StandardScaler rescales numeric features. The supplied StandardScalerParams class is empty; do not invent additional properties. The transformed feature values no longer have their original units.

Create `Workbench.Preprocessing.cs`. The request uses the actual SDK nested DTOs. `SendAsync` reads the input blob with the first key and encrypts the output with the second key.

```csharp
using ParallelModel.Sdk.ML.Preprocessing.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static StandardScalerJobSendRequestModel ScaleRequest(Guid blob, string[] features, string target, string outputName) => new()
    {
        Input = new() { InputBlobId = blob, PreprocessorType = "StandardScaler", PreprocessorParams = new(),
            FeatureColumns = [..features], TargetColumn = target, FileFormat = "csv", KeepOtherColumns = true, GenerateGraphs = false },
        Output = new() { Name = outputName, Tags = ["tutorial"] }, RequestTimeoutSeconds = 300
    };

    public async Task<JobOutput> ScaleAsync(Guid blob, string[] features, string target, CancellationToken ct)
    {
        var request = ScaleRequest(blob, features, target, Name("scale"));
        var api = client.PreprocessingClient;
        var sent = await api.SendAsync(model, request, size, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, "transformed.csv");
        return output;
    }
}
```

The method extracts the named artifact(s) from the manifest. Inspect them and store their blob IDs. For the split, the train and test IDs are separate and use the same feature order. If the expected basename is absent, inspect the real manifest before adjusting the filename.

Save the following JSON as a command file or POST it to `/api/steps`:

```json
{
  "operation": "scale",
  "blob": "YOUR-DATASET-BLOB",
  "features": [
    "x1",
    "x2"
  ],
  "target": "target"
}
```
