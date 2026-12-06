---
title: "14 \u00b7 Console application for standalone operations"
sidebar_position: 14
---

Use one shared dispatcher for all standalone operations and pipeline examples. A command JSON file is a local request body, not a remote SDK request: the dispatcher selects the appropriate strongly typed DTO and module client. Copy all preceding `Workbench.*.cs` files and both pipeline service files before building.

Create `Tutorial.Shared/Command.cs`:

```csharp
using System.Text.Json;
namespace Tutorial;

public sealed record Command
{
    public string Operation { get; init; } = "";
    public Guid? Blob { get; init; }
    public Guid? JobId { get; init; }
    public string? Module { get; init; }
    public Guid? Train { get; init; }
    public Guid? Test { get; init; }
    public Guid? ModelBlobId { get; init; }
    public string[]? Features { get; init; }
    public string? Target { get; init; }
    public string? TextColumn { get; init; }
    public string? Artifact { get; init; }
    public string Algorithm { get; init; } = "tree";
    public bool Stratify { get; init; } = true;
    public bool DiagnosticTrain { get; init; }
    public double[]? Values { get; init; }
}

public sealed partial class Workbench
{
    private static Guid Required(Guid? id, string field) => id is { } value && value != Guid.Empty
        ? value : throw new ArgumentException($"Missing {field}");
    private static string Target(Command c) => !string.IsNullOrWhiteSpace(c.Target) ? c.Target : throw new ArgumentException("Target required");
    private static string[] Features(Command c) => c.Features is { Length: > 0 } features &&
        features.All(x => !string.IsNullOrWhiteSpace(x)) && features.Distinct(StringComparer.Ordinal).Count() == features.Length &&
        !features.Contains(c.Target, StringComparer.Ordinal) ? features : throw new ArgumentException("Invalid features");

    public async Task<object> ExecuteAsync(Command c, CancellationToken ct) => c.Operation switch
    {
        "generate" => await GenerateAsync(ct),
        "read-job" => await ReadExistingJobAsync(c.Module ?? throw new ArgumentException("Module required"), Required(c.JobId,"jobId"), c.Artifact, ct),
        "split" => await SplitAsync(Required(c.Blob,"blob"), Features(c), Target(c), ct, c.Stratify),
        "impute" => await ImputeAsync(Required(c.Blob,"blob"), Features(c), Target(c), ct),
        "scale" => await ScaleAsync(Required(c.Blob,"blob"), Features(c), Target(c), ct),
        "vectorize" => await VectorizeAsync(Required(c.Blob,"blob"), c.TextColumn ?? "text", ct, c.Artifact),
        "decompose" => await DecomposeAsync(Required(c.Blob,"blob"), c.TextColumn ?? "text", ct, c.Artifact),
        "project" => await ProjectAsync(Required(c.Blob,"blob"), Features(c), ct, c.Artifact),
        "select" => await SelectAsync(Required(c.Blob,"blob"), Features(c), Target(c), ct, c.Artifact),
        "train" => await TrainAsync(c.Algorithm, Required(c.Train,"train"), Required(c.Test,"test"), Features(c), Target(c), ct),
        "cluster" => await ClusterAsync(Required(c.Train,"train"), Required(c.Test,"test"), c.TextColumn ?? "text", ct),
        "predict" => await PredictAsync(Required(c.ModelBlobId,"modelBlobId"), Features(c), c.Values ?? throw new ArgumentException("Values required"), ct),
        "pipeline-generate" => await GeneratedPipelineAsync(c.Algorithm, c.Values, ct),
        "diagnostic" => await DiagnosticAsync(ct, c.DiagnosticTrain),
        _ => throw new ArgumentException("Unknown operation")
    };

    private async Task<object> TrainAsync(string algorithm, Guid train, Guid test, string[] features, string target, CancellationToken ct) => algorithm switch
    {
        "tree" => await TrainTreeAsync(train, test, features, target, ct),
        "svm" => await TrainSvmAsync(train, test, features, target, ct),
        "naiveBayes" => await TrainBayesAsync(train, test, features, target, ct),
        "neighbors" => await TrainNeighborsAsync(train, test, features, target, ct),
        "gaussianProcess" => await TrainGaussianAsync(train, test, features, target, ct),
        "neuralNetwork" => await TrainMlpAsync(train, test, features, target, ct),
        "ensemble" => await TrainBoostAsync(train, test, features, target, ct),
        "kernelRidge" => await TrainRidgeAsync(train, test, features, target, ct),
        "isotonic" => await TrainIsotonicAsync(train, test, features, target, ct),
        "linearModel" => await TrainLogisticAsync(train, test, features, target, ct),
        _ => throw new ArgumentException("Unknown trainer")
    };
}
```

Replace `Tutorial.Console/Program.cs`:

```csharp
using System.Text.Json;
using Tutorial;

using var stop = new CancellationTokenSource();
Console.CancelKeyPress += (_, e) => { e.Cancel = true; stop.Cancel(); };
try
{
    using var app = new Workbench();
    await app.AuthenticateAsync(stop.Token);
    object result;
    if (args is ["upload", var path])
        result = await app.UploadAsync(path, stop.Token);
    else if (args is ["pipeline-upload", var csv, var target, var trainer])
        result = await app.UploadedPipelineAsync(csv, target, trainer, null, stop.Token);
    else if (args is ["command", var jsonFile])
    {
        var command = JsonSerializer.Deserialize<Command>(await File.ReadAllTextAsync(jsonFile, stop.Token),
            new JsonSerializerOptions(JsonSerializerDefaults.Web)) ?? throw new ArgumentException("Missing command");
        result = await app.ExecuteAsync(command, stop.Token);
    }
    else throw new ArgumentException("Use upload FILE | command JSON | pipeline-upload FILE TARGET TRAINER");
    Console.WriteLine(JsonSerializer.Serialize(result, new JsonSerializerOptions(JsonSerializerDefaults.Web) { WriteIndented = true }));
    // Pipeline result is a safe summary; reflect failed/cancelled status in the exit code.
    var json = JsonSerializer.SerializeToElement(result, new JsonSerializerOptions(JsonSerializerDefaults.Web));
    if (json.ValueKind == JsonValueKind.Object && json.TryGetProperty("runId", out _) &&
        json.TryGetProperty("status", out var status) && status.GetString() != "Succeeded") Environment.ExitCode = 1;
}
catch (OperationCanceledException) { Console.Error.WriteLine("Local wait cancelled"); Environment.ExitCode = 2; }
catch (Exception ex) { Console.Error.WriteLine($"Operation failed ({ex.GetType().Name}). Inspect the trusted debugger and job ID."); Environment.ExitCode = 1; }
```

## Walk through the baseline

1. Upload points.csv or save `generate.json` from lesson 04 and execute it.
2. Save the returned dataset blob and schema. Create `split.json` from lesson 05 with these values.
3. Copy the two extracted IDs from the split result into `train.json` (lesson 12). Run the chosen trainer.
4. Copy the extracted model blob ID and feature order into `predict.json` (lesson 13). Execute prediction.
5. Experiment with a separate input blob for imputation, scaling, text extraction, decomposition, projection, or selection. Inspect each manifest and extracted schema before chaining.

```powershell
dotnet build
dotnet run --project Tutorial.Console -- upload points.csv
dotnet run --project Tutorial.Console -- command generate.json
dotnet run --project Tutorial.Console -- command split.json
dotnet run --project Tutorial.Console -- command train.json
dotnet run --project Tutorial.Console -- command predict.json
```

Only actual IDs from earlier responses work. A command containing placeholder text is intentionally not runnable until replaced. Stdout carries the result; stderr carries progress identifiers. Ctrl+C stops the local wait; inspect or cancel remote jobs separately.
