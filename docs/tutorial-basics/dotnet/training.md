---
title: "12 \u00b7 Train machine learning algorithms"
sidebar_position: 12
---

Each supervised trainer reads two distinct blobs and writes one output archive. The three encryption keys read train, read test, and protect output respectively. Start with raw numeric train/test partitions from the split lesson. Extract the actual `model.joblib` listed in the manifest; the original ZIP is not a prediction input. Each example returns a model blob reference and the ordered features needed for later prediction. The source exposes these request contracts; successful training for every configuration is not guaranteed.

| Algorithm selector | Task |
| --- | --- |
| `tree` | DecisionTreeClassifier: Binary/multiclass classification; tree plots and rules. |
| `svm` | LinearSVC: Linear margin classifier; use decision scores rather than assuming probability support. |
| `naiveBayes` | GaussianNB: Gaussian likelihood classification on numeric features. |
| `neighbors` | KNeighborsClassifier: Distance-based classification; scaling matters. |
| `gaussianProcess` | GaussianProcessClassifier: Probabilistic classification; expensive on large datasets. |
| `neuralNetwork` | MLPClassifier: Multilayer perceptron; inspect convergence. |
| `ensemble` | AdaBoostClassifier: Boosted trees; check estimator compatibility. |
| `kernelRidge` | KernelRidge: Continuous regression target; do not use classification labels as a benchmark. |
| `isotonic` | IsotonicRegression: Monotone regression; exactly one numeric feature and a continuous target. |
| `linearModel` | LogisticRegression: Logistic classification; inspect convergence and held-out metrics. |
| `cluster` | KMeans text clustering |

## DecisionTreeClassifier

Binary/multiclass classification; tree plots and rules. Create `Workbench.TrainTree.cs`.

```csharp
using ParallelModel.Sdk.ML.Tree.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static DecisionTreeClassifierJobSendRequestModel TreeRequest(Guid train, Guid test, string[] features, string target, string outputName) => new()
    {
        Input = new() { TrainBlobId = train, TestBlobId = test, ClassifierType = "DecisionTreeClassifier",
            FeatureColumns = [..features], TargetColumn = target, FileFormat = "csv",
            ClassifierParams = new() { Criterion = "gini", Splitter = "best", RandomState = 42 },
                TreeArtifacts = new() { PlotMaxDepth = 4, TextMaxDepth = 10, DotMaxDepth = null, Precision = 3, Filled = true,
                    Rounded = true, NodeIds = true, Proportion = false, Fontsize = 8 },
        }, Output = new() { Name = outputName, Tags = ["tutorial", "training"] }, RequestTimeoutSeconds = 300
    };

    public async Task<object> TrainTreeAsync(Guid train, Guid test, string[] features, string target, CancellationToken ct)
    {
        if (train == test) throw new ArgumentException("Use distinct train and test blobs");
        var request = TreeRequest(train, test, features, target, Name("tree"));
        var api = client.TreeClient;
        var sent = await api.SendAsync(model, request, size, key, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, "model.joblib");
        return new { output.JobId, output.Files, modelBlobId = output.Extracted["model.joblib"], features, target };
    }
}
```


## LinearSVC

Linear margin classifier; use decision scores rather than assuming probability support. Create `Workbench.TrainSvm.cs`.

```csharp
using ParallelModel.Sdk.ML.Svm.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static LinearSVCJobSendRequestModel SvmRequest(Guid train, Guid test, string[] features, string target, string outputName) => new()
    {
        Input = new() { TrainBlobId = train, TestBlobId = test, ClassifierType = "LinearSVC",
            FeatureColumns = [..features], TargetColumn = target, FileFormat = "csv",
            ClassifierParams = JsonSerializer.SerializeToElement(new Dictionary<string, object>()), GenerateGraphs = true,
        }, Output = new() { Name = outputName, Tags = ["tutorial", "training"] }, RequestTimeoutSeconds = 300
    };

    public async Task<object> TrainSvmAsync(Guid train, Guid test, string[] features, string target, CancellationToken ct)
    {
        if (train == test) throw new ArgumentException("Use distinct train and test blobs");
        var request = SvmRequest(train, test, features, target, Name("svm"));
        var api = client.SvmClient;
        var sent = await api.SendAsync(model, request, size, key, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, "model.joblib");
        return new { output.JobId, output.Files, modelBlobId = output.Extracted["model.joblib"], features, target };
    }
}
```


## GaussianNB

Gaussian likelihood classification on numeric features. Create `Workbench.TrainNaiveBayes.cs`.

```csharp
using ParallelModel.Sdk.ML.NaiveBayes.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static GaussianNBJobSendRequestModel BayesRequest(Guid train, Guid test, string[] features, string target, string outputName) => new()
    {
        Input = new() { TrainBlobId = train, TestBlobId = test, ClassifierType = "GaussianNB",
            FeatureColumns = [..features], TargetColumn = target, FileFormat = "csv",
            ClassifierParams = new() { VarSmoothing = 1e-9 },
        }, Output = new() { Name = outputName, Tags = ["tutorial", "training"] }, RequestTimeoutSeconds = 300
    };

    public async Task<object> TrainBayesAsync(Guid train, Guid test, string[] features, string target, CancellationToken ct)
    {
        if (train == test) throw new ArgumentException("Use distinct train and test blobs");
        var request = BayesRequest(train, test, features, target, Name("naiveBayes"));
        var api = client.NaiveBayesClient;
        var sent = await api.SendAsync(model, request, size, key, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, "model.joblib");
        return new { output.JobId, output.Files, modelBlobId = output.Extracted["model.joblib"], features, target };
    }
}
```


## KNeighborsClassifier

Distance-based classification; scaling matters. Create `Workbench.TrainNeighbors.cs`.

```csharp
using ParallelModel.Sdk.ML.Neighbors.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static KNeighborsClassifierJobSendRequestModel NeighborsRequest(Guid train, Guid test, string[] features, string target, string outputName) => new()
    {
        Input = new() { TrainBlobId = train, TestBlobId = test, ClassifierType = "KNeighborsClassifier",
            FeatureColumns = [..features], TargetColumn = target, FileFormat = "csv",
            ClassifierParams = new() { NNeighbors = 5, Weights = "distance" }, GenerateGraphs = false,
        }, Output = new() { Name = outputName, Tags = ["tutorial", "training"] }, RequestTimeoutSeconds = 300
    };

    public async Task<object> TrainNeighborsAsync(Guid train, Guid test, string[] features, string target, CancellationToken ct)
    {
        if (train == test) throw new ArgumentException("Use distinct train and test blobs");
        var request = NeighborsRequest(train, test, features, target, Name("neighbors"));
        var api = client.NeighborsClient;
        var sent = await api.SendAsync(model, request, size, key, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, "model.joblib");
        return new { output.JobId, output.Files, modelBlobId = output.Extracted["model.joblib"], features, target };
    }
}
```


## GaussianProcessClassifier

Probabilistic classification; expensive on large datasets. Create `Workbench.TrainGaussianProcess.cs`.

```csharp
using ParallelModel.Sdk.ML.GaussianProcess.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static GaussianProcessClassifierJobSendRequestModel GaussianRequest(Guid train, Guid test, string[] features, string target, string outputName) => new()
    {
        Input = new() { TrainBlobId = train, TestBlobId = test, ClassifierType = "GaussianProcessClassifier",
            FeatureColumns = [..features], TargetColumn = target, FileFormat = "csv",
            ClassifierParams = new() { Kernel = new() { Name = "RBF", Params = new() { LengthScale = 1.0 } }, MaxIterPredict = 100, RandomState = 42 }, GenerateGraphs = false,
        }, Output = new() { Name = outputName, Tags = ["tutorial", "training"] }, RequestTimeoutSeconds = 300
    };

    public async Task<object> TrainGaussianAsync(Guid train, Guid test, string[] features, string target, CancellationToken ct)
    {
        if (train == test) throw new ArgumentException("Use distinct train and test blobs");
        var request = GaussianRequest(train, test, features, target, Name("gaussianProcess"));
        var api = client.GaussianProcessClient;
        var sent = await api.SendAsync(model, request, size, key, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, "model.joblib");
        return new { output.JobId, output.Files, modelBlobId = output.Extracted["model.joblib"], features, target };
    }
}
```


## MLPClassifier

Multilayer perceptron; inspect convergence. Create `Workbench.TrainNeuralNetwork.cs`.

```csharp
using ParallelModel.Sdk.ML.NeuralNetwork.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static MLPClassifierJobSendRequestModel MlpRequest(Guid train, Guid test, string[] features, string target, string outputName) => new()
    {
        Input = new() { TrainBlobId = train, TestBlobId = test, ClassifierType = "MLPClassifier",
            FeatureColumns = [..features], TargetColumn = target, FileFormat = "csv",
            ClassifierParams = new() { HiddenLayerSizes = [100], Solver = "adam", MaxIter = 500, RandomState = 42 },
        }, Output = new() { Name = outputName, Tags = ["tutorial", "training"] }, RequestTimeoutSeconds = 300
    };

    public async Task<object> TrainMlpAsync(Guid train, Guid test, string[] features, string target, CancellationToken ct)
    {
        if (train == test) throw new ArgumentException("Use distinct train and test blobs");
        var request = MlpRequest(train, test, features, target, Name("neuralNetwork"));
        var api = client.NeuralNetworkClient;
        var sent = await api.SendAsync(model, request, size, key, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, "model.joblib");
        return new { output.JobId, output.Files, modelBlobId = output.Extracted["model.joblib"], features, target };
    }
}
```


## AdaBoostClassifier

Boosted trees; check estimator compatibility. Create `Workbench.TrainEnsemble.cs`.

```csharp
using ParallelModel.Sdk.ML.Ensemble.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static AdaBoostClassifierJobSendRequestModel BoostRequest(Guid train, Guid test, string[] features, string target, string outputName) => new()
    {
        Input = new() { TrainBlobId = train, TestBlobId = test, ClassifierType = "AdaBoostClassifier",
            FeatureColumns = [..features], TargetColumn = target, FileFormat = "csv",
            DataType = "numeric_table", GenerateGraphs = false, ClassifierParams = new() { NEstimators = 15, LearningRate = 0.75,
                    Estimator = new() { Name = "base_tree", EstimatorType = "DecisionTreeClassifier", EstimatorParams = new() { MaxDepth = 2 } } },
        }, Output = new() { Name = outputName, Tags = ["tutorial", "training"] }, RequestTimeoutSeconds = 1800
    };

    public async Task<object> TrainBoostAsync(Guid train, Guid test, string[] features, string target, CancellationToken ct)
    {
        if (train == test) throw new ArgumentException("Use distinct train and test blobs");
        var request = BoostRequest(train, test, features, target, Name("ensemble"));
        var api = client.EnsembleClient;
        var sent = await api.SendAsync(model, request, size, key, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, "model.joblib");
        return new { output.JobId, output.Files, modelBlobId = output.Extracted["model.joblib"], features, target };
    }
}
```


## KernelRidge

Continuous regression target; do not use classification labels as a benchmark. Create `Workbench.TrainKernelRidge.cs`.

```csharp
using ParallelModel.Sdk.ML.KernelRidge.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static KernelRidgeJobSendRequestModel RidgeRequest(Guid train, Guid test, string[] features, string target, string outputName) => new()
    {
        Input = new() { TrainBlobId = train, TestBlobId = test, ClassifierType = "KernelRidge",
            FeatureColumns = [..features], TargetColumn = target, FileFormat = "csv",
            ClassifierParams = new() { Alpha = 1.0, Kernel = "rbf", Gamma = 0.1 },
        }, Output = new() { Name = outputName, Tags = ["tutorial", "training"] }, RequestTimeoutSeconds = 300
    };

    public async Task<object> TrainRidgeAsync(Guid train, Guid test, string[] features, string target, CancellationToken ct)
    {
        if (train == test) throw new ArgumentException("Use distinct train and test blobs");
        var request = RidgeRequest(train, test, features, target, Name("kernelRidge"));
        var api = client.KernelRidgeClient;
        var sent = await api.SendAsync(model, request, size, key, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, "model.joblib");
        return new { output.JobId, output.Files, modelBlobId = output.Extracted["model.joblib"], features, target };
    }
}
```


## IsotonicRegression

Monotone regression; exactly one numeric feature and a continuous target. Create `Workbench.TrainIsotonic.cs`.

```csharp
using ParallelModel.Sdk.ML.Isotonic.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static IsotonicRegressionJobSendRequestModel IsotonicRequest(Guid train, Guid test, string[] features, string target, string outputName) => new()
    {
        Input = new() { TrainBlobId = train, TestBlobId = test, ClassifierType = "IsotonicRegression",
            FeatureColumns = [..features], TargetColumn = target, FileFormat = "csv",
            ClassifierParams = new() { Increasing = true, OutOfBounds = "clip" },
        }, Output = new() { Name = outputName, Tags = ["tutorial", "training"] }, RequestTimeoutSeconds = 300
    };

    public async Task<object> TrainIsotonicAsync(Guid train, Guid test, string[] features, string target, CancellationToken ct)
    {
        if (train == test) throw new ArgumentException("Use distinct train and test blobs");
        var request = IsotonicRequest(train, test, features, target, Name("isotonic"));
        var api = client.IsotonicClient;
        var sent = await api.SendAsync(model, request, size, key, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, "model.joblib");
        return new { output.JobId, output.Files, modelBlobId = output.Extracted["model.joblib"], features, target };
    }
}
```


## LogisticRegression

Logistic classification; inspect convergence and held-out metrics. Create `Workbench.TrainLinearModel.cs`.

```csharp
using ParallelModel.Sdk.ML.LinearModel.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    private static LogisticRegressionJobSendRequestModel LogisticRequest(Guid train, Guid test, string[] features, string target, string outputName) => new()
    {
        Input = new() { TrainBlobId = train, TestBlobId = test, ClassifierType = "LogisticRegression",
            FeatureColumns = [..features], TargetColumn = target, FileFormat = "csv",
            ClassifierParams = new() { ["max_iter"] = JsonSerializer.SerializeToElement(1000), ["random_state"] = JsonSerializer.SerializeToElement(42) }, GenerateGraphs = false,
        }, Output = new() { Name = outputName, Tags = ["tutorial", "training"] }, RequestTimeoutSeconds = 300
    };

    public async Task<object> TrainLogisticAsync(Guid train, Guid test, string[] features, string target, CancellationToken ct)
    {
        if (train == test) throw new ArgumentException("Use distinct train and test blobs");
        var request = LogisticRequest(train, test, features, target, Name("linearModel"));
        var api = client.LinearModelClient;
        var sent = await api.SendAsync(model, request, size, key, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        var output = await ExtractAsync(job,
            async (id, path, token) => await api.ExtractAsync(model, id, path, size, key, key,
                timeout: HttpTimeout, cancellationToken: token), ct, "model.joblib");
        return new { output.JobId, output.Files, modelBlobId = output.Extracted["model.joblib"], features, target };
    }
}
```


## KMeans text clustering

Upload documents.csv and create distinct text partitions. For the model-selection step, use features `["text"]`, target `target`, and stratify by the supplied labels if compatible with the worker. This clustering request uses a text column and vectorizer parameters, not a numeric feature list. The labels are not supervised training targets here. Create `Workbench.Cluster.cs`:

```csharp
using ParallelModel.Sdk.ML.Cluster.Models.Requests;
using System.Text.Json;

namespace Tutorial;

public sealed partial class Workbench
{
    public async Task<JobOutput> ClusterAsync(Guid train, Guid test, string textColumn, CancellationToken ct)
    {
        if (train == test) throw new ArgumentException("Use distinct text partitions");
        var request = new KMeansJobSendRequestModel
        {
            Input = new() { TrainBlobId = train, TestBlobId = test, ClassifierType = "KMeans",
                ClassifierParams = new() { NClusters = 2 }, TextColumn = textColumn, FileFormat = "csv",
                VectorizerParams = new() { NgramRange = [1, 1], MinDf = 1, MaxFeatures = 100 }, SvdComponents = 2, GenerateGraphs = false },
            Output = new() { Name = Name("cluster") }
        };
        var api = client.ClusterClient;
        var sent = await api.SendAsync(model, request, size, key, key, key, timeout: HttpTimeout, cancellationToken: ct);
        var job = await FinishAsync(sent,
            async (id, token) => await api.StatusAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.LogAsync(model, id, size, timeout: HttpTimeout, cancellationToken: token),
            async (id, token) => await api.ResultAsync(model, id, size, key, timeout: HttpTimeout, cancellationToken: token), ct);
        return new JobOutput(job.JobId, job.Files, new());
    }
}
```

Inspect the manifest instead of assuming a classifier artifact or inference contract. The clustering method returns only job ID and file names. For regression, upload this separate miniature dataset and split with `stratify: false`:

```csv
x1,target
0,0.20
1,1.25
2,2.30
3,3.35
4,4.40
5,5.45
6,6.50
7,7.55
8,8.60
9,9.65
10,10.70
11,11.75
12,12.80
13,13.85
14,14.90
15,15.95
16,17.00
17,18.05
18,19.10
19,20.15
```

## Run a trainer

Use actual IDs and schema from lesson 05. The console and API both accept this command. For other trainers change the selector, data and task as appropriate. Do not send raw predictions to a model trained on separately transformed features.

```json
{
  "operation": "train",
  "algorithm": "tree",
  "train": "TRAIN-BLOB",
  "test": "TEST-BLOB",
  "features": [
    "x1",
    "x2"
  ],
  "target": "target"
}
```

```json
{
  "operation": "cluster",
  "train": "TEXT-TRAIN-BLOB",
  "test": "TEXT-TEST-BLOB",
  "textColumn": "text"
}
```
