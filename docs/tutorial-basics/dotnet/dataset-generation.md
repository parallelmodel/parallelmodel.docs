---
title: "04 \u00b7 Generate a classification dataset"
sidebar_position: 4
---

Use a standalone scikit-learn `make_classification` job instead of uploading a file. The generator creates 200 rows, two informative features, two classes and one cluster per class. It needs no input key or input blob; the output archive is encrypted with the configured key. Its feature names are read from returned metadata rather than assumed to be `x1,x2`.

Create `Workbench.Dataset.cs`:

```csharp
using ParallelModel.Sdk.ML.Dataset.Models;
namespace Tutorial;
public sealed partial class Workbench
{
    private static ScikitLearnDatasetAlgorithmParams Generator() => new()
    {
        NSamples = 200, NFeatures = 2, NInformative = 2, NRedundant = 0,
        NClasses = 2, NClustersPerClass = 1, RandomState = 42
    };

    public async Task<object> GenerateAsync(CancellationToken ct)
    {
        var request = new ParallelModelDatasetSendRequestModel<ScikitLearnDatasetAlgorithmParams>
        {
            Input = new() { PackageType = "scikit-learn", AlgorithmType = "make_classification", AlgorithmParams = Generator() },
            Output = new() { Name = Name("dataset"), RecordType = "Generic", AccessTier = "Hot", Tags = ["tutorial"] },
            RequestTimeoutSeconds = 300
        };
        var api = client.DatasetClient;
        var sent = await api.SendAsync(model, request, size, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, "dataset.csv");
        var stats = Payload(job.Result).GetProperty("stats");
        var features = stats.GetProperty("feature_columns").EnumerateArray().Select(x => x.GetString()!).ToArray();
        var target = stats.GetProperty("target_columns").EnumerateArray().Single().GetString();
        if (features.Length != 2 || string.IsNullOrWhiteSpace(target))
            throw new InvalidOperationException("Unexpected generated schema");
        return new { blob = output.Extracted["dataset.csv"], features, target, output.JobId, output.Files };
    }
}
```

The result manifest exposes `stats.feature_columns`, `stats.target_columns` and artifact paths. Download or inspect the extracted CSV before selecting features. Extraction creates the reusable dataset blob. Use the returned `blob`, `features` and `target` in the following model-selection lesson.

Save this command as `generate.json` and run `dotnet run --project Tutorial.Console -- command generate.json`, or POST it to `/api/steps`.

```json
{
  "operation": "generate"
}
```
