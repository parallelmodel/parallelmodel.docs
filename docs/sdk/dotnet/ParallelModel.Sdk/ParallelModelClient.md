# ParallelModelClient class

Provides the main entry point for the ParallelModel SDK, including authentication, API requests, shared resources, machine learning operations and pipeline orchestration.

```csharp
public sealed class ParallelModelClient : IDisposable
```

## Public Members

| name | description |
| --- | --- |
| [ParallelModelClient](ParallelModelClient/ParallelModelClient.md)(…) | Initializes the ParallelModel SDK client, validates a copy of the supplied configuration and creates the specialized resource and machine learning clients. |
| [BlobClient](ParallelModelClient/BlobClient.md) { get; } | Gets the client for managing blob storage resources. |
| [ClusterClient](ParallelModelClient/ClusterClient.md) { get; } | Gets the client for clustering operations. |
| [DatasetClient](ParallelModelClient/DatasetClient.md) { get; } | Gets the client for generating and managing datasets. |
| [DecompositionClient](ParallelModelClient/DecompositionClient.md) { get; } | Gets the client for decomposition and dimensionality reduction. |
| [defaultParallelModelAuthentication](ParallelModelClient/defaultParallelModelAuthentication.md) { get; } | Gets the authentication component used to obtain and refresh access tokens. |
| [EnsembleClient](ParallelModelClient/EnsembleClient.md) { get; } | Gets the client for ensemble learning operations. |
| [FeatureExtractionClient](ParallelModelClient/FeatureExtractionClient.md) { get; } | Gets the client for extracting features from input data. |
| [FeatureSelectionClient](ParallelModelClient/FeatureSelectionClient.md) { get; } | Gets the client for selecting relevant input features. |
| [GaussianProcessClient](ParallelModelClient/GaussianProcessClient.md) { get; } | Gets the client for Gaussian process operations. |
| [ImputeClient](ParallelModelClient/ImputeClient.md) { get; } | Gets the client for handling missing values through imputation. |
| [IsotonicClient](ParallelModelClient/IsotonicClient.md) { get; } | Gets the client for isotonic regression operations. |
| [KernelRidgeClient](ParallelModelClient/KernelRidgeClient.md) { get; } | Gets the client for kernel ridge regression operations. |
| [LinearModelClient](ParallelModelClient/LinearModelClient.md) { get; } | Gets the client for linear model operations. |
| [ModelClient](ParallelModelClient/ModelClient.md) { get; } | Gets the client for managing ParallelModel model resources. |
| [ModelSelectionClient](ParallelModelClient/ModelSelectionClient.md) { get; } | Gets the client for dataset splitting, cross-validation and model selection. |
| [NaiveBayesClient](ParallelModelClient/NaiveBayesClient.md) { get; } | Gets the client for naive Bayes operations. |
| [NeighborsClient](ParallelModelClient/NeighborsClient.md) { get; } | Gets the client for nearest-neighbor operations. |
| [NeuralNetworkClient](ParallelModelClient/NeuralNetworkClient.md) { get; } | Gets the client for neural network operations. |
| [PipelineClient](ParallelModelClient/PipelineClient.md) { get; } | Gets the client for constructing and running machine learning pipelines. |
| [PredictClient](ParallelModelClient/PredictClient.md) { get; } | Gets the client for running inference with trained models. |
| [PreprocessingClient](ParallelModelClient/PreprocessingClient.md) { get; } | Gets the client for preprocessing datasets. |
| [RandomProjectionClient](ParallelModelClient/RandomProjectionClient.md) { get; } | Gets the client for random projection operations. |
| [Region](ParallelModelClient/Region.md) { get; } | Gets the configured ParallelModel region sent with API requests. |
| [SvmClient](ParallelModelClient/SvmClient.md) { get; } | Gets the client for support vector machine operations. |
| [TreeClient](ParallelModelClient/TreeClient.md) { get; } | Gets the client for decision tree and extra-tree operations. |
| [AuthenticateAsync](ParallelModelClient/AuthenticateAsync.md)(…) | Authenticates with ParallelModel through the configured authentication component. |
| [DeleteAsync](ParallelModelClient/DeleteAsync.md)(…) | Sends an authenticated HTTP DELETE request to the Core API with an optional JSON payload. |
| [Dispose](ParallelModelClient/Dispose.md)() | Disposes the HTTP client if it was created by this instance; externally supplied HTTP clients are left undisposed. |
| [GetAsync](ParallelModelClient/GetAsync.md)(…) | Sends an authenticated HTTP GET request to the Core API. |
| [PostAsync](ParallelModelClient/PostAsync.md)(…) | Sends an authenticated HTTP POST request to the Core API with an optional JSON payload. |
| [PutAsync](ParallelModelClient/PutAsync.md)(…) | Sends an authenticated HTTP PUT request to the Core API with an optional JSON payload. |
| [SendAsync](ParallelModelClient/SendAsync.md)(…) | Sends an authenticated request to the Core API, serializing the supplied payload as JSON when present. |
| [SendContentAsync](ParallelModelClient/SendContentAsync.md)(…) | Sends an authenticated request with caller-provided HTTP content to the Core API. |

## Remarks

An internally created HTTP client is disposed with this instance. An externally supplied HTTP client remains owned by the caller.

## See Also

* namespace [ParallelModel.Sdk](../ParallelModel.Sdk.md)

<!-- DO NOT EDIT: generated by xmldocmd for ParallelModel.Sdk.dll -->
