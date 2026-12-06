---
title: "01 \u00b7 Configure and run a training pipeline"
sidebar_position: 1
---

The current C# implementation differs from the older `Pipeline-Specification.md`: it requires one dataset source first, followed by exactly one ModelSelection step, optional diagnostic transformations, a trainer, and optional final prediction. The SDK orchestrates jobs and transfers blob references automatically. Use `Create(modelId, options).Configure(...).RunAsync(...)`; no invented `Add` methods or server pipeline endpoint is required.

```text
DatasetGenerate OR DatasetUpload (or DatasetExisting)
    -> ModelSelection -> trainer -> optional Predict
```

The shared request factories from standalone lessons are reused here. Encryption keys are resolved from symbolic references, never passed into the browser. For this baseline use numeric classification without transforms. The generated data has two features. For uploaded CSV use points.csv and target `target`. The `ConfirmTrainingEvaluationContract` flag is intentionally false: execution success is not proof of a validated evaluation.

Create `Workbench.Pipeline.cs`:

```csharp
using ParallelModel.Sdk.ML.Pipeline;
using ParallelModel.Sdk.ML.Pipeline.Models;

namespace Tutorial;

public sealed partial class Workbench
{
    private PipelineOptions Options(PipelineMode mode) => new()
    {
        Mode = mode, ComputeSize = size, DefaultOutputKeyReference = "tutorial-key",
        ResolveEncryptionKey = reference => reference == "tutorial-key" ? key : throw new InvalidOperationException("Unknown key reference"),
        OverallTimeout = TimeSpan.FromMinutes(45),
        AllowIndependentPartitionFitForDiagnostics = mode != PipelineMode.Training,
        ConfirmTrainingEvaluationContract = false,
        DatasetInspection = new() { FileFormat = "csv", DataKind = PipelineDataKind.Numeric }
    };

    private static IPipelineStep Selection() => PipelineSteps.ModelSelection((data, name) =>
        SplitRequest(data.BlobId, data.FeatureColumns.ToArray(),
            data.TargetColumn ?? throw new InvalidOperationException("Target required"), name));

    private static IPipelineStep Trainer(string algorithm) => algorithm switch
    {
        "tree" => PipelineSteps.Tree<ParallelModel.Sdk.ML.Tree.Models.Requests.DecisionTreeClassifierJobSendRequestModel>((pair, name) => TreeRequest(pair.Train.BlobId, pair.Test.BlobId, pair.Train.FeatureColumns.ToArray(), pair.Train.TargetColumn ?? throw new InvalidOperationException("Target required"), name)),
        "svm" => PipelineSteps.Svm<ParallelModel.Sdk.ML.Svm.Models.Requests.LinearSVCJobSendRequestModel>((pair, name) => SvmRequest(pair.Train.BlobId, pair.Test.BlobId, pair.Train.FeatureColumns.ToArray(), pair.Train.TargetColumn ?? throw new InvalidOperationException("Target required"), name)),
        "naiveBayes" => PipelineSteps.NaiveBayes<ParallelModel.Sdk.ML.NaiveBayes.Models.Requests.GaussianNBJobSendRequestModel>((pair, name) => BayesRequest(pair.Train.BlobId, pair.Test.BlobId, pair.Train.FeatureColumns.ToArray(), pair.Train.TargetColumn ?? throw new InvalidOperationException("Target required"), name)),
        "neighbors" => PipelineSteps.Neighbors<ParallelModel.Sdk.ML.Neighbors.Models.Requests.KNeighborsClassifierJobSendRequestModel>((pair, name) => NeighborsRequest(pair.Train.BlobId, pair.Test.BlobId, pair.Train.FeatureColumns.ToArray(), pair.Train.TargetColumn ?? throw new InvalidOperationException("Target required"), name)),
        "gaussianProcess" => PipelineSteps.GaussianProcess<ParallelModel.Sdk.ML.GaussianProcess.Models.Requests.GaussianProcessClassifierJobSendRequestModel>((pair, name) => GaussianRequest(pair.Train.BlobId, pair.Test.BlobId, pair.Train.FeatureColumns.ToArray(), pair.Train.TargetColumn ?? throw new InvalidOperationException("Target required"), name)),
        "neuralNetwork" => PipelineSteps.NeuralNetwork<ParallelModel.Sdk.ML.NeuralNetwork.Models.Requests.MLPClassifierJobSendRequestModel>((pair, name) => MlpRequest(pair.Train.BlobId, pair.Test.BlobId, pair.Train.FeatureColumns.ToArray(), pair.Train.TargetColumn ?? throw new InvalidOperationException("Target required"), name)),
        "ensemble" => PipelineSteps.Ensemble<ParallelModel.Sdk.ML.Ensemble.Models.Requests.AdaBoostClassifierJobSendRequestModel>((pair, name) => BoostRequest(pair.Train.BlobId, pair.Test.BlobId, pair.Train.FeatureColumns.ToArray(), pair.Train.TargetColumn ?? throw new InvalidOperationException("Target required"), name)),
        "linearModel" => PipelineSteps.LinearModel<ParallelModel.Sdk.ML.LinearModel.Models.Requests.LogisticRegressionJobSendRequestModel>((pair, name) => LogisticRequest(pair.Train.BlobId, pair.Test.BlobId, pair.Train.FeatureColumns.ToArray(), pair.Train.TargetColumn ?? throw new InvalidOperationException("Target required"), name)),
        _ => throw new ArgumentException("Choose a classification trainer")
    };

    private static PipelineCallbacks Observe() => new()
    {
        OnResponse = (e, ct) =>
        {
            Console.Error.WriteLine($"{e.RunId} step {e.StepIndex} {e.Module} {e.Operation} job {e.JobId}");
            return Task.CompletedTask;
        }
    };

    private static object Summary(PipelineRunResult run) => new
    {
        run.RunId, status = run.Status.ToString(), run.EvaluationReady,
        dataset = run.Dataset is { } d ? new { d.BlobId, d.FeatureColumns, d.TargetColumn } : null,
        model = run.Model is { } m ? new { m.ModelBlobId, m.FeatureColumns, m.TargetColumn, m.AcceptsRawInput, m.Algorithm } : null,
        steps = run.Steps.Select(s => new { s.Index, s.Name, s.Module, status = s.Status.ToString() }),
        failure = run.Failure is { } f ? new { f.StepIndex, f.Module, f.JobId, operation = f.Operation?.ToString() } : null,
        run.Prediction
    };

    private async Task<object> RunBaselineAsync(IPipelineStep source, string algorithm, double[]? values, CancellationToken ct)
    {
        var steps = new List<IPipelineStep> { source, Selection(), Trainer(algorithm) };
        if (values is { Length: > 0 })
            steps.Add(PipelineSteps.Predict("Predict", values, PipelinePredictionInputKind.Raw));
        var run = await client.PipelineClient.Create(model, Options(PipelineMode.Training))
            .Configure(steps.ToArray()).RunAsync(Observe(), ct);
        return Summary(run);
    }

    public Task<object> GeneratedPipelineAsync(string algorithm, double[]? values, CancellationToken ct) =>
        RunBaselineAsync(PipelineSteps.DatasetGenerate("scikit-learn", "make_classification", Generator(),
            dataKind: PipelineDataKind.Numeric), algorithm, values, ct);

    public Task<object> UploadedPipelineAsync(string path, string target, string algorithm, double[]? values, CancellationToken ct) =>
        RunBaselineAsync(PipelineSteps.DatasetUpload(path, target, dataKind: PipelineDataKind.Numeric), algorithm, values, ct);
}
```

`RunAsync` can return a failed or cancelled run instead of throwing. Check `status` before consuming model or prediction. The summary avoids exposing full response events, exceptions and echoed secrets. It includes the model blob and ordered features, dataset metadata subset and step status. The callbacks log only operation identifiers. `EvaluationReady` remains false until the caller explicitly confirms the training/evaluation contract with evidence.

If the generated worker cannot infer a single target from metadata, pass the actual target name to `DatasetGenerate` or configure `DatasetInspection.TargetColumn`. Use `DatasetExisting(blobId)` and `DatasetInspection.ExistingBlobEncryptionKeyReference` for a previously uploaded blob, rather than uploading twice. Provide the existing dataset target in `DatasetInspection.TargetColumn` if it cannot be inferred; this tutorial’s command dispatcher exposes the two acquisition paths, not a third existing-blob pipeline command.

## Generate and train

```json
{
  "operation": "pipeline-generate",
  "algorithm": "tree",
  "values": [
    0.2,
    -0.4
  ]
}
```

Use the command in the console or POST it to `/api/pipelines/generated`. Omit `values` to train without predicting; a new prediction call can reuse the returned model blob. Values are in the generated schema's order. Inspect that order before using the model for a real application.

## Upload and train

Run `dotnet run --project Tutorial.Console -- pipeline-upload points.csv target tree` or POST `points.csv` to `/api/pipelines/uploaded` (multipart fields `file`, `target`, `algorithm`). The SDK itself uploads and inspects the source; the server must keep the temporary local file until the run completes. Then call the standalone prediction endpoint with the returned model ID and features.
