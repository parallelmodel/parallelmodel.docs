---
title: "13 \u00b7 Predict with the extracted model"
sidebar_position: 13
---

The prediction client is a direct inference call, not the five-step training job lifecycle. Use the extracted joblib blob ID, not the original training archive or platform model ID. Preserve the model feature names and order. This example is for a numeric model trained without transformations; it accepts one row with named JSON values. `PredictProba`, `DecisionFunction` and `Transform` are other supported request values but must match the estimator's capability.

Create `Workbench.Predict.cs`:

```csharp
using ParallelModel.Sdk.ML.Predict.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    public async Task<JsonElement> PredictAsync(Guid modelBlobId, string[] features, double[] values, CancellationToken ct)
    {
        if (modelBlobId == Guid.Empty || features.Length == 0 || features.Length != values.Length ||
            features.Distinct(StringComparer.Ordinal).Count() != features.Length || values.Any(x => !double.IsFinite(x)))
            throw new ArgumentException("Values must match unique ordered model features");
        var row = features.Zip(values).ToDictionary(x => x.First, x => JsonSerializer.SerializeToElement(x.Second), StringComparer.Ordinal);
        var request = new PredictJobSendRequestModel
        {
            ModelId = model, RequestId = Guid.NewGuid(),
            Input = new() { ModelBlobId = modelBlobId, ModelFilePath = null, FeatureColumns = [..features],
                InputValues = [row], InferenceType = "Predict", DataType = "numeric", InputLayout = "auto" },
            RequestTimeoutSeconds = 200
        };
        return Payload(await client.PredictClient.SendAsync(model, request, key, HttpTimeout, ct));
    }
}
```

Do not deserialize arbitrary joblib files locally; joblib is a trusted model artifact produced by the platform. Store the trusted model reference together with its schema and key reference. For an actual deployment, validate prediction against that stored schema rather than accepting a caller-defined schema as authoritative. Return the result to an authorized caller only.

```json
{
  "operation": "predict",
  "modelBlobId": "EXTRACTED-MODEL-BLOB",
  "features": [
    "x1",
    "x2"
  ],
  "values": [
    7,
    3
  ]
}
```
