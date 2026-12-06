# ParallelModel.Sdk assembly

## ParallelModel.Sdk namespace

| public type | description |
| --- | --- |
| class [ParallelModelClient](./ParallelModel.Sdk/ParallelModelClient.md) | Provides the main entry point for the ParallelModel SDK, including authentication, API requests, shared resources, machine learning operations and pipeline orchestration. |
| record [ParallelModelResponse&lt;TData&gt;](./ParallelModel.Sdk/ParallelModelResponse-1.md) | Represents a ParallelModel API response with a strongly typed data payload while retaining the HTTP status, original response text and headers. |
| record [ParallelModelResponse](./ParallelModel.Sdk/ParallelModelResponse.md) | Represents an untyped ParallelModel API response, preserving the HTTP status, parsed JSON data, original response text and headers. |
| static class [ParallelModelResponseExtensions](./ParallelModel.Sdk/ParallelModelResponseExtensions.md) | Provides extension methods for converting untyped ParallelModel responses into strongly typed responses. |

## ParallelModel.Sdk.Authentication namespace

| public type | description |
| --- | --- |
| class [DefaultParallelModelAuthentication](./ParallelModel.Sdk.Authentication/DefaultParallelModelAuthentication.md) | Manages OAuth access tokens, scope discovery and authentication requests for the ParallelModel SDK. |
| class [DefaultParallelModelAuthenticationOptions](./ParallelModel.Sdk.Authentication/DefaultParallelModelAuthenticationOptions.md) | Defines authentication, API endpoint, timeout and token refresh settings for the ParallelModel SDK. |

## ParallelModel.Sdk.Authentication.Models.Authentication namespace

| public type | description |
| --- | --- |
| class [AccessTokenResponseModel](./ParallelModel.Sdk.Authentication.Models.Authentication/AccessTokenResponseModel.md) | Represents the OAuth access token response returned by the authentication API. |
| class [ScopeModel](./ParallelModel.Sdk.Authentication.Models.Authentication/ScopeModel.md) | Represents an OAuth scope returned by the authentication API. |

## ParallelModel.Sdk.Converters namespace

| public type | description |
| --- | --- |
| class [FlexibleGuidJsonConverter](./ParallelModel.Sdk.Converters/FlexibleGuidJsonConverter.md) | Converts GUID values between JSON strings and their .NET representation. |

## ParallelModel.Sdk.Exceptions namespace

| public type | description |
| --- | --- |
| class [ParallelModelApiException](./ParallelModel.Sdk.Exceptions/ParallelModelApiException.md) | Represents an API error and exposes the HTTP status and available diagnostic details. |
| class [ParallelModelAuthenticationException](./ParallelModel.Sdk.Exceptions/ParallelModelAuthenticationException.md) | Represents an authentication failure returned by the API or OAuth server. |
| class [ParallelModelAuthorizationException](./ParallelModel.Sdk.Exceptions/ParallelModelAuthorizationException.md) | Represents an API request rejected due to insufficient authorization. |
| class [ParallelModelConfigurationException](./ParallelModel.Sdk.Exceptions/ParallelModelConfigurationException.md) | Represents a missing or invalid SDK configuration value. |
| class [ParallelModelException](./ParallelModel.Sdk.Exceptions/ParallelModelException.md) | Serves as the base exception for ParallelModel SDK errors. |
| class [ParallelModelFileTransferException](./ParallelModel.Sdk.Exceptions/ParallelModelFileTransferException.md) | Represents an error encountered during a file transfer. |
| class [ParallelModelNotFoundException](./ParallelModel.Sdk.Exceptions/ParallelModelNotFoundException.md) | Represents an API response indicating that the requested resource was not found. |
| class [ParallelModelRateLimitException](./ParallelModel.Sdk.Exceptions/ParallelModelRateLimitException.md) | Represents an API response indicating that the request rate limit was exceeded. |
| class [ParallelModelResponseDecodeException](./ParallelModel.Sdk.Exceptions/ParallelModelResponseDecodeException.md) | Represents a failure to decode an API response. |
| class [ParallelModelServerException](./ParallelModel.Sdk.Exceptions/ParallelModelServerException.md) | Represents an API response indicating a server-side error. |
| class [ParallelModelTransportException](./ParallelModel.Sdk.Exceptions/ParallelModelTransportException.md) | Represents a failure in the transport of an API request or response. |
| class [ParallelModelValidationException](./ParallelModel.Sdk.Exceptions/ParallelModelValidationException.md) | Represents an API response indicating invalid request data. |

## ParallelModel.Sdk.ML.Cluster namespace

| public type | description |
| --- | --- |
| class [ParallelModelClusterClient](./ParallelModel.Sdk.ML.Cluster/ParallelModelClusterClient.md) | Provides operations for submitting and managing ParallelModel cluster jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.Cluster.Models.Requests namespace

| public type | description |
| --- | --- |
| class [AffinityPropagationJobSendRequestModel](./ParallelModel.Sdk.ML.Cluster.Models.Requests/AffinityPropagationJobSendRequestModel.md) | Represents the submission request for an AffinityPropagation job. |
| class [AgglomerativeClusteringJobSendRequestModel](./ParallelModel.Sdk.ML.Cluster.Models.Requests/AgglomerativeClusteringJobSendRequestModel.md) | Represents the submission request for an AgglomerativeClustering job. |
| class [BirchJobSendRequestModel](./ParallelModel.Sdk.ML.Cluster.Models.Requests/BirchJobSendRequestModel.md) | Represents the submission request for a Birch job. |
| class [BisectingKMeansJobSendRequestModel](./ParallelModel.Sdk.ML.Cluster.Models.Requests/BisectingKMeansJobSendRequestModel.md) | Represents the submission request for a BisectingKMeans job. |
| class [DBSCANJobSendRequestModel](./ParallelModel.Sdk.ML.Cluster.Models.Requests/DBSCANJobSendRequestModel.md) | Represents the submission request for a DBSCAN job. |
| class [HDBSCANJobSendRequestModel](./ParallelModel.Sdk.ML.Cluster.Models.Requests/HDBSCANJobSendRequestModel.md) | Represents the submission request for a HDBSCAN job. |
| interface [IParallelModelClusterSendRequest](./ParallelModel.Sdk.ML.Cluster.Models.Requests/IParallelModelClusterSendRequest.md) | Marks request models accepted by the ParallelModel cluster job submission API. |
| class [KMeansJobSendRequestModel](./ParallelModel.Sdk.ML.Cluster.Models.Requests/KMeansJobSendRequestModel.md) | Represents the submission request for a KMeans job. |
| class [MeanShiftJobSendRequestModel](./ParallelModel.Sdk.ML.Cluster.Models.Requests/MeanShiftJobSendRequestModel.md) | Represents the submission request for a MeanShift job. |
| class [MiniBatchKMeansJobSendRequestModel](./ParallelModel.Sdk.ML.Cluster.Models.Requests/MiniBatchKMeansJobSendRequestModel.md) | Represents the submission request for a MiniBatchKMeans job. |
| class [OPTICSJobSendRequestModel](./ParallelModel.Sdk.ML.Cluster.Models.Requests/OPTICSJobSendRequestModel.md) | Represents the submission request for an OPTICS job. |
| class [ParallelModelClusterOutputModel](./ParallelModel.Sdk.ML.Cluster.Models.Requests/ParallelModelClusterOutputModel.md) | Contains output metadata requested for ParallelModel cluster jobs. |
| class [SpectralClusteringJobSendRequestModel](./ParallelModel.Sdk.ML.Cluster.Models.Requests/SpectralClusteringJobSendRequestModel.md) | Represents the submission request for a SpectralClustering job. |

## ParallelModel.Sdk.ML.Cluster.Models.Responses namespace

| public type | description |
| --- | --- |
| class [AffinityPropagationJobSendResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/AffinityPropagationJobSendResponseModel.md) | Represents the response to submission of an AffinityPropagation job. |
| class [AffinityPropagationPublishedClassifierParamsModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/AffinityPropagationPublishedClassifierParamsModel.md) | Contains the published estimator parameters for AffinityPropagation jobs. |
| class [AffinityPropagationPublishedInputModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/AffinityPropagationPublishedInputModel.md) | Contains the published input configuration for AffinityPropagation jobs. |
| class [AgglomerativeClusteringJobSendResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/AgglomerativeClusteringJobSendResponseModel.md) | Represents the response to submission of an AgglomerativeClustering job. |
| class [AgglomerativeClusteringPublishedClassifierParamsModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/AgglomerativeClusteringPublishedClassifierParamsModel.md) | Contains the published estimator parameters for AgglomerativeClustering jobs. |
| class [AgglomerativeClusteringPublishedInputModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/AgglomerativeClusteringPublishedInputModel.md) | Contains the published input configuration for AgglomerativeClustering jobs. |
| class [BirchJobSendResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/BirchJobSendResponseModel.md) | Represents the response to submission of a Birch job. |
| class [BirchPublishedClassifierParamsModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/BirchPublishedClassifierParamsModel.md) | Contains the published estimator parameters for Birch jobs. |
| class [BirchPublishedInputModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/BirchPublishedInputModel.md) | Contains the published input configuration for Birch jobs. |
| class [BisectingKMeansJobSendResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/BisectingKMeansJobSendResponseModel.md) | Represents the response to submission of a BisectingKMeans job. |
| class [BisectingKMeansPublishedClassifierParamsModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/BisectingKMeansPublishedClassifierParamsModel.md) | Contains the published estimator parameters for BisectingKMeans jobs. |
| class [BisectingKMeansPublishedInputModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/BisectingKMeansPublishedInputModel.md) | Contains the published input configuration for BisectingKMeans jobs. |
| class [DBSCANJobSendResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/DBSCANJobSendResponseModel.md) | Represents the response to submission of a DBSCAN job. |
| class [DBSCANPublishedClassifierParamsModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/DBSCANPublishedClassifierParamsModel.md) | Contains the published estimator parameters for DBSCAN jobs. |
| class [DBSCANPublishedInputModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/DBSCANPublishedInputModel.md) | Contains the published input configuration for DBSCAN jobs. |
| class [HDBSCANJobSendResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/HDBSCANJobSendResponseModel.md) | Represents the response to submission of a HDBSCAN job. |
| class [HDBSCANPublishedClassifierParamsModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/HDBSCANPublishedClassifierParamsModel.md) | Contains the published estimator parameters for HDBSCAN jobs. |
| class [HDBSCANPublishedInputModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/HDBSCANPublishedInputModel.md) | Contains the published input configuration for HDBSCAN jobs. |
| class [KMeansJobSendResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/KMeansJobSendResponseModel.md) | Inferred from the SDK request contract and the shared send response shape; no send JSON was supplied for this algorithm. |
| class [KMeansPublishedClassifierParamsModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/KMeansPublishedClassifierParamsModel.md) | Contains the published estimator parameters for KMeans jobs. |
| class [KMeansPublishedInputModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/KMeansPublishedInputModel.md) | Contains the published input configuration for KMeans jobs. |
| class [MeanShiftJobSendResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/MeanShiftJobSendResponseModel.md) | Represents the response to submission of a MeanShift job. |
| class [MeanShiftPublishedClassifierParamsModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/MeanShiftPublishedClassifierParamsModel.md) | Contains the published estimator parameters for MeanShift jobs. |
| class [MeanShiftPublishedInputModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/MeanShiftPublishedInputModel.md) | Contains the published input configuration for MeanShift jobs. |
| class [MiniBatchKMeansJobSendResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/MiniBatchKMeansJobSendResponseModel.md) | Inferred from the SDK request contract and the shared send response shape; no send JSON was supplied for this algorithm. |
| class [MiniBatchKMeansPublishedClassifierParamsModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/MiniBatchKMeansPublishedClassifierParamsModel.md) | Contains the published estimator parameters for MiniBatchKMeans jobs. |
| class [MiniBatchKMeansPublishedInputModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/MiniBatchKMeansPublishedInputModel.md) | Contains the published input configuration for MiniBatchKMeans jobs. |
| class [OPTICSJobSendResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/OPTICSJobSendResponseModel.md) | Inferred from the SDK request contract and the shared send response shape; no send JSON was supplied for this algorithm. |
| class [OPTICSPublishedClassifierParamsModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/OPTICSPublishedClassifierParamsModel.md) | Contains the published estimator parameters for OPTICS jobs. |
| class [OPTICSPublishedInputModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/OPTICSPublishedInputModel.md) | Contains the published input configuration for OPTICS jobs. |
| class [ParallelModelClusterJobExtractResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/ParallelModelClusterJobExtractResponseModel.md) | Provisional extract response. No successful extract JSON was supplied. Optional properties are unverified; AdditionalData preserves other fields. |
| class [ParallelModelClusterJobLogResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/ParallelModelClusterJobLogResponseModel.md) | Represents a log response for a ParallelModel cluster job. |
| abstract class [ParallelModelClusterJobResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/ParallelModelClusterJobResponseModel.md) | Provides common timing information for ParallelModel cluster job responses. |
| abstract class [ParallelModelClusterJobSendResponseModel&lt;TInput&gt;](./ParallelModel.Sdk.ML.Cluster.Models.Responses/ParallelModelClusterJobSendResponseModel-1.md) | Represents the response to submission of a ParallelModel cluster job. |
| class [ParallelModelClusterJobStatusResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/ParallelModelClusterJobStatusResponseModel.md) | Represents the reported status of a ParallelModel cluster job. |
| abstract class [ParallelModelClusterPublishedInputModel&lt;TClassifierParams&gt;](./ParallelModel.Sdk.ML.Cluster.Models.Responses/ParallelModelClusterPublishedInputModel-1.md) | Contains the published input configuration for ParallelModel cluster jobs. |
| class [ParallelModelClusterPublishedOutputModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/ParallelModelClusterPublishedOutputModel.md) | Contains published output metadata for ParallelModel cluster jobs. |
| class [ParallelModelClusterPublishedPayloadModel&lt;TInput&gt;](./ParallelModel.Sdk.ML.Cluster.Models.Responses/ParallelModelClusterPublishedPayloadModel-1.md) | Contains the JSON payload published for ParallelModel cluster job submission. |
| class [ParallelModelClusterPublishedRequestModel&lt;TInput&gt;](./ParallelModel.Sdk.ML.Cluster.Models.Responses/ParallelModelClusterPublishedRequestModel-1.md) | Contains the published request and messaging information for ParallelModel cluster jobs. |
| abstract class [ParallelModelClusterPublishedTrainTestInputModel&lt;TClassifierParams&gt;](./ParallelModel.Sdk.ML.Cluster.Models.Responses/ParallelModelClusterPublishedTrainTestInputModel-1.md) | Contains the published input configuration, including training and test data, for ParallelModel cluster jobs. |
| class [ParallelModelClusterPublishedVectorizerParamsModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/ParallelModelClusterPublishedVectorizerParamsModel.md) | Contains the published text vectorization parameters for ParallelModel cluster jobs. |
| class [SpectralClusteringJobSendResponseModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/SpectralClusteringJobSendResponseModel.md) | Represents the response to submission of a SpectralClustering job. |
| class [SpectralClusteringPublishedClassifierParamsModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/SpectralClusteringPublishedClassifierParamsModel.md) | Contains the published estimator parameters for SpectralClustering jobs. |
| class [SpectralClusteringPublishedInputModel](./ParallelModel.Sdk.ML.Cluster.Models.Responses/SpectralClusteringPublishedInputModel.md) | Contains the published input configuration for SpectralClustering jobs. |

## ParallelModel.Sdk.ML.Dataset namespace

| public type | description |
| --- | --- |
| class [ParallelModelDatasetClient](./ParallelModel.Sdk.ML.Dataset/ParallelModelDatasetClient.md) | Provides operations for submitting and managing ParallelModel dataset jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.Dataset.Models namespace

| public type | description |
| --- | --- |
| class [DatasetGraphGeneratorKwargs](./ParallelModel.Sdk.ML.Dataset.Models/DatasetGraphGeneratorKwargs.md) | Contains additional arguments for a dataset graph generator. |
| static class [DatasetPredefinedValues](./ParallelModel.Sdk.ML.Dataset.Models/DatasetPredefinedValues.md) | Defines predefined string values used by dataset requests. |
| abstract class [ParallelModelDatasetCancelResponseModel](./ParallelModel.Sdk.ML.Dataset.Models/ParallelModelDatasetCancelResponseModel.md) | Represents the response to a ParallelModel dataset cancellation operation. |
| class [ParallelModelDatasetExtractResponseModel](./ParallelModel.Sdk.ML.Dataset.Models/ParallelModelDatasetExtractResponseModel.md) | Represents the response to extraction of a ParallelModel dataset artifact. |
| class [ParallelModelDatasetLogResponseModel](./ParallelModel.Sdk.ML.Dataset.Models/ParallelModelDatasetLogResponseModel.md) | Represents a log entry for a ParallelModel dataset job. |
| class [ParallelModelDatasetResultResponseModel](./ParallelModel.Sdk.ML.Dataset.Models/ParallelModelDatasetResultResponseModel.md) | Contains the reported result of a ParallelModel dataset job. |
| class [ParallelModelDatasetSendRequestModel&lt;TAlgorithmParams&gt;](./ParallelModel.Sdk.ML.Dataset.Models/ParallelModelDatasetSendRequestModel-1.md) | Represents a ParallelModel dataset job submission request. |
| record [ParallelModelDatasetSendResponseModel&lt;TAlgorithmParams&gt;](./ParallelModel.Sdk.ML.Dataset.Models/ParallelModelDatasetSendResponseModel-1.md) | Represents the response to a ParallelModel dataset job submission. |
| abstract class [ParallelModelDatasetStatusResponseModel](./ParallelModel.Sdk.ML.Dataset.Models/ParallelModelDatasetStatusResponseModel.md) | Represents the status response for a ParallelModel dataset job. |
| class [ScikitLearnDatasetAlgorithmParams](./ParallelModel.Sdk.ML.Dataset.Models/ScikitLearnDatasetAlgorithmParams.md) | Contains optional parameters for scikit-learn dataset loading and generation. |
| class [TorchGeometricDatasetAlgorithmParams](./ParallelModel.Sdk.ML.Dataset.Models/TorchGeometricDatasetAlgorithmParams.md) | Contains optional parameters for PyTorch Geometric dataset loading and generation. |

## ParallelModel.Sdk.ML.Decomposition namespace

| public type | description |
| --- | --- |
| class [ParallelModelDecompositionClient](./ParallelModel.Sdk.ML.Decomposition/ParallelModelDecompositionClient.md) | Provides operations for submitting and managing ParallelModel decomposition jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.Decomposition.Models.Requests namespace

| public type | description |
| --- | --- |
| class [DictionaryLearningJobSendRequestModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/DictionaryLearningJobSendRequestModel.md) | Represents the submission request for a DictionaryLearning job. |
| class [FactorAnalysisJobSendRequestModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/FactorAnalysisJobSendRequestModel.md) | Represents the submission request for a FactorAnalysis job. |
| class [FastICAJobSendRequestModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/FastICAJobSendRequestModel.md) | Represents the submission request for a FastICA job. |
| class [IncrementalPCAJobSendRequestModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/IncrementalPCAJobSendRequestModel.md) | Represents the submission request for an IncrementalPCA job. |
| interface [IParallelModelDecompositionSendRequest](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/IParallelModelDecompositionSendRequest.md) | Marker for supported Decomposition job/send requests. |
| class [KernelPCAJobSendRequestModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/KernelPCAJobSendRequestModel.md) | Represents the submission request for a KernelPCA job. |
| class [LatentDirichletAllocationJobSendRequestModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/LatentDirichletAllocationJobSendRequestModel.md) | Represents the submission request for a LatentDirichletAllocation job. |
| class [MiniBatchDictionaryLearningJobSendRequestModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/MiniBatchDictionaryLearningJobSendRequestModel.md) | Represents the submission request for a MiniBatchDictionaryLearning job. |
| class [MiniBatchNMFJobSendRequestModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/MiniBatchNMFJobSendRequestModel.md) | Represents the submission request for a MiniBatchNMF job. |
| class [MiniBatchSparsePCAJobSendRequestModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/MiniBatchSparsePCAJobSendRequestModel.md) | Represents the submission request for a MiniBatchSparsePCA job. |
| class [NMFJobSendRequestModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/NMFJobSendRequestModel.md) | Represents the submission request for an NMF job. |
| class [ParallelModelDecompositionOutputModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/ParallelModelDecompositionOutputModel.md) | Contains output metadata requested for ParallelModel decomposition jobs. |
| class [PCAJobSendRequestModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/PCAJobSendRequestModel.md) | Represents the submission request for a PCA job. |
| class [SparseCoderJobSendRequestModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/SparseCoderJobSendRequestModel.md) | Represents the submission request for a SparseCoder job. |
| class [SparsePCAJobSendRequestModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/SparsePCAJobSendRequestModel.md) | Represents the submission request for a SparsePCA job. |
| class [TruncatedSVDJobSendRequestModel](./ParallelModel.Sdk.ML.Decomposition.Models.Requests/TruncatedSVDJobSendRequestModel.md) | Represents the submission request for a TruncatedSVD job. |

## ParallelModel.Sdk.ML.Ensemble namespace

| public type | description |
| --- | --- |
| class [ParallelModelEnsembleClient](./ParallelModel.Sdk.ML.Ensemble/ParallelModelEnsembleClient.md) | Provides operations for submitting and managing ParallelModel ensemble jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.Ensemble.Models.Requests namespace

| public type | description |
| --- | --- |
| class [AdaBoostClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/AdaBoostClassifierJobSendRequestModel.md) | Represents the submission request for an AdaBoostClassifier job. |
| class [AdaBoostRegressorJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/AdaBoostRegressorJobSendRequestModel.md) | Represents the submission request for an AdaBoostRegressor job. |
| class [BaggingClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/BaggingClassifierJobSendRequestModel.md) | Represents the submission request for a BaggingClassifier job. |
| class [BaggingRegressorJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/BaggingRegressorJobSendRequestModel.md) | Represents the submission request for a BaggingRegressor job. |
| class [ExtraTreesClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/ExtraTreesClassifierJobSendRequestModel.md) | Represents the submission request for an ExtraTreesClassifier job. |
| class [ExtraTreesRegressorJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/ExtraTreesRegressorJobSendRequestModel.md) | Represents the submission request for an ExtraTreesRegressor job. |
| class [GradientBoostingClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/GradientBoostingClassifierJobSendRequestModel.md) | Represents the submission request for a GradientBoostingClassifier job. |
| class [GradientBoostingRegressorJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/GradientBoostingRegressorJobSendRequestModel.md) | Represents the submission request for a GradientBoostingRegressor job. |
| class [HistGradientBoostingClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/HistGradientBoostingClassifierJobSendRequestModel.md) | Represents the submission request for a HistGradientBoostingClassifier job. |
| class [HistGradientBoostingRegressorJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/HistGradientBoostingRegressorJobSendRequestModel.md) | Represents the submission request for a HistGradientBoostingRegressor job. |
| interface [IParallelModelEnsembleSendRequest](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/IParallelModelEnsembleSendRequest.md) | Marker for supported Ensemble job/send requests. |
| class [IsolationForestJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/IsolationForestJobSendRequestModel.md) | Represents the submission request for an IsolationForest job. |
| class [ParallelModelEnsembleOutputModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/ParallelModelEnsembleOutputModel.md) | Contains output metadata requested for ParallelModel ensemble jobs. |
| class [RandomForestClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/RandomForestClassifierJobSendRequestModel.md) | Represents the submission request for a RandomForestClassifier job. |
| class [RandomForestRegressorJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/RandomForestRegressorJobSendRequestModel.md) | Represents the submission request for a RandomForestRegressor job. |
| class [RandomTreesEmbeddingJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/RandomTreesEmbeddingJobSendRequestModel.md) | Represents the submission request for a RandomTreesEmbedding job. |
| class [StackingClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/StackingClassifierJobSendRequestModel.md) | Represents the submission request for a StackingClassifier job. |
| class [StackingRegressorJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/StackingRegressorJobSendRequestModel.md) | Represents the submission request for a StackingRegressor job. |
| class [VotingClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/VotingClassifierJobSendRequestModel.md) | Represents the submission request for a VotingClassifier job. |
| class [VotingRegressorJobSendRequestModel](./ParallelModel.Sdk.ML.Ensemble.Models.Requests/VotingRegressorJobSendRequestModel.md) | Represents the submission request for a VotingRegressor job. |

## ParallelModel.Sdk.ML.FeatureExtraction namespace

| public type | description |
| --- | --- |
| class [ParallelModelFeatureExtractionClient](./ParallelModel.Sdk.ML.FeatureExtraction/ParallelModelFeatureExtractionClient.md) | Provides operations for submitting and managing ParallelModel feature extraction jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.FeatureExtraction.Models.Requests namespace

| public type | description |
| --- | --- |
| class [CountVectorizerJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureExtraction.Models.Requests/CountVectorizerJobSendRequestModel.md) | Represents the submission request for a CountVectorizer job. |
| class [HashingVectorizerJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureExtraction.Models.Requests/HashingVectorizerJobSendRequestModel.md) | Represents the submission request for a HashingVectorizer job. |
| interface [IParallelModelFeatureExtractionSendRequest](./ParallelModel.Sdk.ML.FeatureExtraction.Models.Requests/IParallelModelFeatureExtractionSendRequest.md) | Marker for supported Feature Extraction job/send requests. |
| class [ParallelModelFeatureExtractionOutputModel](./ParallelModel.Sdk.ML.FeatureExtraction.Models.Requests/ParallelModelFeatureExtractionOutputModel.md) | Contains output metadata requested for ParallelModel feature extraction jobs. |
| class [TfidfTransformerJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureExtraction.Models.Requests/TfidfTransformerJobSendRequestModel.md) | Represents the submission request for a TfidfTransformer job. |
| class [TfidfVectorizerJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureExtraction.Models.Requests/TfidfVectorizerJobSendRequestModel.md) | Represents the submission request for a TfidfVectorizer job. |

## ParallelModel.Sdk.ML.FeatureSelection namespace

| public type | description |
| --- | --- |
| class [ParallelModelFeatureSelectionClient](./ParallelModel.Sdk.ML.FeatureSelection/ParallelModelFeatureSelectionClient.md) | Provides operations for submitting and managing ParallelModel feature selection jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.FeatureSelection.Models namespace

| public type | description |
| --- | --- |
| abstract class [ParallelModelFeatureSelectionCancelResponseModel](./ParallelModel.Sdk.ML.FeatureSelection.Models/ParallelModelFeatureSelectionCancelResponseModel.md) | Represents the response to a ParallelModel feature selection cancellation operation. |
| class [ParallelModelFeatureSelectionExtractResponseModel](./ParallelModel.Sdk.ML.FeatureSelection.Models/ParallelModelFeatureSelectionExtractResponseModel.md) | Represents the response to extraction of a ParallelModel feature selection artifact. |
| class [ParallelModelFeatureSelectionLogResponseModel](./ParallelModel.Sdk.ML.FeatureSelection.Models/ParallelModelFeatureSelectionLogResponseModel.md) | Represents a log entry for a ParallelModel feature selection job. |
| class [ParallelModelFeatureSelectionResultResponseModel](./ParallelModel.Sdk.ML.FeatureSelection.Models/ParallelModelFeatureSelectionResultResponseModel.md) | Contains the reported result of a ParallelModel feature selection job. |
| class [ParallelModelFeatureSelectionSendResponseModel](./ParallelModel.Sdk.ML.FeatureSelection.Models/ParallelModelFeatureSelectionSendResponseModel.md) | Represents the response to a ParallelModel feature selection job submission. |
| abstract class [ParallelModelFeatureSelectionStatusResponseModel](./ParallelModel.Sdk.ML.FeatureSelection.Models/ParallelModelFeatureSelectionStatusResponseModel.md) | Represents the status response for a ParallelModel feature selection job. |

## ParallelModel.Sdk.ML.FeatureSelection.Models.Requests namespace

| public type | description |
| --- | --- |
| class [Chi2JobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/Chi2JobSendRequestModel.md) | Represents the submission request for a Chi2 job. |
| class [FClassifJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/FClassifJobSendRequestModel.md) | Represents the submission request for a FClassif job. |
| class [FRegressionJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/FRegressionJobSendRequestModel.md) | Represents the submission request for a FRegression job. |
| class [GenericUnivariateSelectJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/GenericUnivariateSelectJobSendRequestModel.md) | Represents the submission request for a GenericUnivariateSelect job. |
| interface [IParallelModelFeatureSelectionSendRequest](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/IParallelModelFeatureSelectionSendRequest.md) | Marks request models accepted by the ParallelModel feature selection job submission API. |
| class [MutualInfoClassifJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/MutualInfoClassifJobSendRequestModel.md) | Represents the submission request for a MutualInfoClassif job. |
| class [MutualInfoRegressionJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/MutualInfoRegressionJobSendRequestModel.md) | Represents the submission request for a MutualInfoRegression job. |
| class [ParallelModelFeatureSelectionOutputModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/ParallelModelFeatureSelectionOutputModel.md) | Contains output metadata requested for ParallelModel feature selection jobs. |
| class [RFECVJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/RFECVJobSendRequestModel.md) | Represents the submission request for a RFECV job. |
| class [RFEJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/RFEJobSendRequestModel.md) | Represents the submission request for a RFE job. |
| class [RRegressionJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/RRegressionJobSendRequestModel.md) | Represents the submission request for a RRegression job. |
| class [SelectFdrJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/SelectFdrJobSendRequestModel.md) | Represents the submission request for a SelectFdr job. |
| class [SelectFprJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/SelectFprJobSendRequestModel.md) | Represents the submission request for a SelectFpr job. |
| class [SelectFromModelJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/SelectFromModelJobSendRequestModel.md) | Represents the submission request for a SelectFromModel job. |
| class [SelectFweJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/SelectFweJobSendRequestModel.md) | Represents the submission request for a SelectFwe job. |
| class [SelectKBestJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/SelectKBestJobSendRequestModel.md) | Represents the submission request for a SelectKBest job. |
| class [SelectPercentileJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/SelectPercentileJobSendRequestModel.md) | Represents the submission request for a SelectPercentile job. |
| class [SequentialFeatureSelectorJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/SequentialFeatureSelectorJobSendRequestModel.md) | Represents the submission request for a SequentialFeatureSelector job. |
| class [VarianceThresholdJobSendRequestModel](./ParallelModel.Sdk.ML.FeatureSelection.Models.Requests/VarianceThresholdJobSendRequestModel.md) | Represents the submission request for a VarianceThreshold job. |

## ParallelModel.Sdk.ML.GaussianProcess namespace

| public type | description |
| --- | --- |
| class [ParallelModelGaussianProcessClient](./ParallelModel.Sdk.ML.GaussianProcess/ParallelModelGaussianProcessClient.md) | Provides operations for submitting and managing ParallelModel Gaussian process jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.GaussianProcess.Models.Requests namespace

| public type | description |
| --- | --- |
| class [GaussianProcessClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.GaussianProcess.Models.Requests/GaussianProcessClassifierJobSendRequestModel.md) | Represents the submission request for a GaussianProcessClassifier job. |
| class [GaussianProcessRegressorJobSendRequestModel](./ParallelModel.Sdk.ML.GaussianProcess.Models.Requests/GaussianProcessRegressorJobSendRequestModel.md) | Represents the submission request for a GaussianProcessRegressor job. |
| interface [IParallelModelGaussianProcessSendRequest](./ParallelModel.Sdk.ML.GaussianProcess.Models.Requests/IParallelModelGaussianProcessSendRequest.md) | Marker for supported GaussianProcess job/send requests. |
| class [ParallelModelGaussianProcessOutputModel](./ParallelModel.Sdk.ML.GaussianProcess.Models.Requests/ParallelModelGaussianProcessOutputModel.md) | Contains output metadata requested for ParallelModel Gaussian process jobs. |

## ParallelModel.Sdk.ML.Impute namespace

| public type | description |
| --- | --- |
| class [ParallelModelImputeClient](./ParallelModel.Sdk.ML.Impute/ParallelModelImputeClient.md) | Provides operations for submitting and managing ParallelModel imputation jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.Impute.Models namespace

| public type | description |
| --- | --- |
| abstract class [ParallelModelImputeCancelResponseModel](./ParallelModel.Sdk.ML.Impute.Models/ParallelModelImputeCancelResponseModel.md) | Represents the response to a ParallelModel impute cancellation operation. |
| class [ParallelModelImputeExtractResponseModel](./ParallelModel.Sdk.ML.Impute.Models/ParallelModelImputeExtractResponseModel.md) | Represents the response to extraction of a ParallelModel impute artifact. |
| class [ParallelModelImputeLogResponseModel](./ParallelModel.Sdk.ML.Impute.Models/ParallelModelImputeLogResponseModel.md) | Represents a log entry for a ParallelModel imputation job. |
| class [ParallelModelImputeResultResponseModel](./ParallelModel.Sdk.ML.Impute.Models/ParallelModelImputeResultResponseModel.md) | Contains the reported result of a ParallelModel imputation job. |
| class [ParallelModelImputeSendResponseModel](./ParallelModel.Sdk.ML.Impute.Models/ParallelModelImputeSendResponseModel.md) | Represents the response to a ParallelModel imputation job submission. |
| abstract class [ParallelModelImputeStatusResponseModel](./ParallelModel.Sdk.ML.Impute.Models/ParallelModelImputeStatusResponseModel.md) | Represents the status response for a ParallelModel imputation job. |

## ParallelModel.Sdk.ML.Impute.Models.Requests namespace

| public type | description |
| --- | --- |
| interface [IParallelModelImputeSendRequest](./ParallelModel.Sdk.ML.Impute.Models.Requests/IParallelModelImputeSendRequest.md) | Marks request models accepted by the ParallelModel imputation job submission API. |
| class [IterativeImputerJobSendRequestModel](./ParallelModel.Sdk.ML.Impute.Models.Requests/IterativeImputerJobSendRequestModel.md) | Represents the submission request for an IterativeImputer job. |
| class [KNNImputerJobSendRequestModel](./ParallelModel.Sdk.ML.Impute.Models.Requests/KNNImputerJobSendRequestModel.md) | Represents the submission request for a KNNImputer job. |
| class [MissingIndicatorJobSendRequestModel](./ParallelModel.Sdk.ML.Impute.Models.Requests/MissingIndicatorJobSendRequestModel.md) | Represents the submission request for a MissingIndicator job. |
| class [ParallelModelImputeOutputModel](./ParallelModel.Sdk.ML.Impute.Models.Requests/ParallelModelImputeOutputModel.md) | Contains output metadata requested for ParallelModel imputation jobs. |
| class [SimpleImputerJobSendRequestModel](./ParallelModel.Sdk.ML.Impute.Models.Requests/SimpleImputerJobSendRequestModel.md) | Represents the submission request for a SimpleImputer job. |

## ParallelModel.Sdk.ML.Isotonic namespace

| public type | description |
| --- | --- |
| class [ParallelModelIsotonicClient](./ParallelModel.Sdk.ML.Isotonic/ParallelModelIsotonicClient.md) | Provides operations for submitting and managing ParallelModel isotonic jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.Isotonic.Models.Requests namespace

| public type | description |
| --- | --- |
| interface [IParallelModelIsotonicSendRequest](./ParallelModel.Sdk.ML.Isotonic.Models.Requests/IParallelModelIsotonicSendRequest.md) | Marker for supported Isotonic job/send requests. |
| class [IsotonicRegressionJobSendRequestModel](./ParallelModel.Sdk.ML.Isotonic.Models.Requests/IsotonicRegressionJobSendRequestModel.md) | Represents the submission request for an IsotonicRegression job. |
| class [ParallelModelIsotonicOutputModel](./ParallelModel.Sdk.ML.Isotonic.Models.Requests/ParallelModelIsotonicOutputModel.md) | Contains output metadata requested for ParallelModel isotonic jobs. |

## ParallelModel.Sdk.ML.KernelRidge namespace

| public type | description |
| --- | --- |
| class [ParallelModelKernelRidgeClient](./ParallelModel.Sdk.ML.KernelRidge/ParallelModelKernelRidgeClient.md) | Provides operations for submitting and managing ParallelModel kernel ridge jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.KernelRidge.Models.Requests namespace

| public type | description |
| --- | --- |
| interface [IParallelModelKernelRidgeSendRequest](./ParallelModel.Sdk.ML.KernelRidge.Models.Requests/IParallelModelKernelRidgeSendRequest.md) | Marker for supported KernelRidge job/send requests. |
| class [KernelRidgeJobSendRequestModel](./ParallelModel.Sdk.ML.KernelRidge.Models.Requests/KernelRidgeJobSendRequestModel.md) | Represents the submission request for a ParallelModel kernel ridge job. |
| class [ParallelModelKernelRidgeOutputModel](./ParallelModel.Sdk.ML.KernelRidge.Models.Requests/ParallelModelKernelRidgeOutputModel.md) | Contains output metadata requested for ParallelModel kernel ridge jobs. |

## ParallelModel.Sdk.ML.LinearModel namespace

| public type | description |
| --- | --- |
| class [ParallelModelLinearModelClient](./ParallelModel.Sdk.ML.LinearModel/ParallelModelLinearModelClient.md) | Provides operations for submitting and managing ParallelModel linear model jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.LinearModel.Models.Requests namespace

| public type | description |
| --- | --- |
| interface [IParallelModelLinearModelSendRequest](./ParallelModel.Sdk.ML.LinearModel.Models.Requests/IParallelModelLinearModelSendRequest.md) | Marker for supported LinearModel job/send requests. |
| class [LogisticRegressionCVJobSendRequestModel](./ParallelModel.Sdk.ML.LinearModel.Models.Requests/LogisticRegressionCVJobSendRequestModel.md) | Represents the submission request for a LogisticRegressionCV job. |
| class [LogisticRegressionJobSendRequestModel](./ParallelModel.Sdk.ML.LinearModel.Models.Requests/LogisticRegressionJobSendRequestModel.md) | Represents the submission request for a LogisticRegression job. |
| class [ParallelModelLinearModelOutputModel](./ParallelModel.Sdk.ML.LinearModel.Models.Requests/ParallelModelLinearModelOutputModel.md) | Contains output metadata requested for ParallelModel linear model jobs. |
| class [PassiveAggressiveClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.LinearModel.Models.Requests/PassiveAggressiveClassifierJobSendRequestModel.md) | Represents the submission request for a PassiveAggressiveClassifier job. |
| class [PerceptronJobSendRequestModel](./ParallelModel.Sdk.ML.LinearModel.Models.Requests/PerceptronJobSendRequestModel.md) | Represents the submission request for a Perceptron job. |
| class [RidgeClassifierCVJobSendRequestModel](./ParallelModel.Sdk.ML.LinearModel.Models.Requests/RidgeClassifierCVJobSendRequestModel.md) | Represents the submission request for a RidgeClassifierCV job. |
| class [RidgeClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.LinearModel.Models.Requests/RidgeClassifierJobSendRequestModel.md) | Represents the submission request for a RidgeClassifier job. |
| class [SGDClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.LinearModel.Models.Requests/SGDClassifierJobSendRequestModel.md) | Represents the submission request for a SGDClassifier job. |
| class [SGDOneClassSVMJobSendRequestModel](./ParallelModel.Sdk.ML.LinearModel.Models.Requests/SGDOneClassSVMJobSendRequestModel.md) | Represents the submission request for a SGDOneClassSVM job. |

## ParallelModel.Sdk.ML.ModelSelection namespace

| public type | description |
| --- | --- |
| class [ParallelModelModelSelectionClient](./ParallelModel.Sdk.ML.ModelSelection/ParallelModelModelSelectionClient.md) | Provides operations for submitting and managing ParallelModel model selection jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.ModelSelection.Models namespace

| public type | description |
| --- | --- |
| abstract class [ParallelModelModelSelectionCancelResponseModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionCancelResponseModel.md) | Represents the response to a ParallelModel model selection cancellation operation. |
| class [ParallelModelModelSelectionExtractResponseModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionExtractResponseModel.md) | Represents the response to extraction of a ParallelModel model selection artifact. |
| class [ParallelModelModelSelectionLogResponseModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionLogResponseModel.md) | Represents a log entry for a ParallelModel model selection job. |
| class [ParallelModelModelSelectionResultContainerModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionResultContainerModel.md) | Contains container information reported by the model selection job. |
| class [ParallelModelModelSelectionResultEffectiveParamsModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionResultEffectiveParamsModel.md) | Contains effective algorithm parameters reported by the model selection job. |
| class [ParallelModelModelSelectionResultEnvironmentModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionResultEnvironmentModel.md) | Contains environment information reported by the model selection job. |
| class [ParallelModelModelSelectionResultEstimatorModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionResultEstimatorModel.md) | Contains estimator information reported by the model selection job. |
| class [ParallelModelModelSelectionResultExecutionModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionResultExecutionModel.md) | Contains execution information reported by the model selection job. |
| class [ParallelModelModelSelectionResultFoldSizeModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionResultFoldSizeModel.md) | Contains fold size information reported by the model selection job. |
| class [ParallelModelModelSelectionResultLearnedModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionResultLearnedModel.md) | Contains learned information reported by the model selection job. |
| class [ParallelModelModelSelectionResultMetricsModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionResultMetricsModel.md) | Contains metrics information reported by the model selection job. |
| class [ParallelModelModelSelectionResultPythonModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionResultPythonModel.md) | Contains python information reported by the model selection job. |
| class [ParallelModelModelSelectionResultResponseModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionResultResponseModel.md) | Contains the reported result of a ParallelModel model selection job. |
| class [ParallelModelModelSelectionResultRuntimeModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionResultRuntimeModel.md) | Contains runtime information reported by the model selection job. |
| class [ParallelModelModelSelectionResultStatsModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionResultStatsModel.md) | Contains stats information reported by the model selection job. |
| class [ParallelModelModelSelectionSendResponseModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionSendResponseModel.md) | Represents the response to a ParallelModel model selection job submission. |
| abstract class [ParallelModelModelSelectionStatusResponseModel](./ParallelModel.Sdk.ML.ModelSelection.Models/ParallelModelModelSelectionStatusResponseModel.md) | Represents the status response for a ParallelModel model selection job. |

## ParallelModel.Sdk.ML.ModelSelection.Models.Requests namespace

| public type | description |
| --- | --- |
| class [CheckCvJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/CheckCvJobSendRequestModel.md) | Represents the submission request for a CheckCv job. |
| class [CrossValidateJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/CrossValidateJobSendRequestModel.md) | Represents the submission request for a CrossValidate job. |
| class [CrossValPredictJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/CrossValPredictJobSendRequestModel.md) | Represents the submission request for a CrossValPredict job. |
| class [CrossValScoreJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/CrossValScoreJobSendRequestModel.md) | Represents the submission request for a CrossValScore job. |
| class [FixedThresholdClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/FixedThresholdClassifierJobSendRequestModel.md) | Represents the submission request for a FixedThresholdClassifier job. |
| class [GridSearchCVJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/GridSearchCVJobSendRequestModel.md) | Represents the submission request for a GridSearchCV job. |
| class [GroupKFoldJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/GroupKFoldJobSendRequestModel.md) | Represents the submission request for a GroupKFold job. |
| class [GroupShuffleSplitJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/GroupShuffleSplitJobSendRequestModel.md) | Represents the submission request for a GroupShuffleSplit job. |
| class [HalvingGridSearchCVJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/HalvingGridSearchCVJobSendRequestModel.md) | Represents the submission request for a HalvingGridSearchCV job. |
| class [HalvingRandomSearchCVJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/HalvingRandomSearchCVJobSendRequestModel.md) | Represents the submission request for a HalvingRandomSearchCV job. |
| interface [IParallelModelModelSelectionSendRequest](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/IParallelModelModelSelectionSendRequest.md) | Marker for the supported ModelSelection job/send request contracts. |
| class [KFoldJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/KFoldJobSendRequestModel.md) | Represents the submission request for a KFold job. |
| class [LearningCurveDisplayJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/LearningCurveDisplayJobSendRequestModel.md) | Represents the submission request for a LearningCurveDisplay job. |
| class [LearningCurveJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/LearningCurveJobSendRequestModel.md) | Represents the submission request for a LearningCurve job. |
| class [LeaveOneGroupOutJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/LeaveOneGroupOutJobSendRequestModel.md) | Represents the submission request for a LeaveOneGroupOut job. |
| class [LeaveOneOutJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/LeaveOneOutJobSendRequestModel.md) | Represents the submission request for a LeaveOneOut job. |
| class [LeavePGroupsOutJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/LeavePGroupsOutJobSendRequestModel.md) | Represents the submission request for a LeavePGroupsOut job. |
| class [LeavePOutJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/LeavePOutJobSendRequestModel.md) | Represents the submission request for a LeavePOut job. |
| class [ParallelModelModelSelectionOutputModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/ParallelModelModelSelectionOutputModel.md) | Contains output metadata requested for ParallelModel model selection jobs. |
| class [ParameterGridJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/ParameterGridJobSendRequestModel.md) | Represents the submission request for a ParameterGrid job. |
| class [ParameterSamplerJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/ParameterSamplerJobSendRequestModel.md) | Represents the submission request for a ParameterSampler job. |
| class [PermutationTestScoreJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/PermutationTestScoreJobSendRequestModel.md) | Represents the submission request for a PermutationTestScore job. |
| class [PredefinedSplitJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/PredefinedSplitJobSendRequestModel.md) | Represents the submission request for a PredefinedSplit job. |
| class [RandomizedSearchCVJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/RandomizedSearchCVJobSendRequestModel.md) | Represents the submission request for a RandomizedSearchCV job. |
| class [RepeatedKFoldJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/RepeatedKFoldJobSendRequestModel.md) | Represents the submission request for a RepeatedKFold job. |
| class [RepeatedStratifiedKFoldJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/RepeatedStratifiedKFoldJobSendRequestModel.md) | Represents the submission request for a RepeatedStratifiedKFold job. |
| class [ShuffleSplitJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/ShuffleSplitJobSendRequestModel.md) | Represents the submission request for a ShuffleSplit job. |
| class [StratifiedGroupKFoldJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/StratifiedGroupKFoldJobSendRequestModel.md) | Represents the submission request for a StratifiedGroupKFold job. |
| class [StratifiedKFoldJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/StratifiedKFoldJobSendRequestModel.md) | Represents the submission request for a StratifiedKFold job. |
| class [StratifiedShuffleSplitJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/StratifiedShuffleSplitJobSendRequestModel.md) | Represents the submission request for a StratifiedShuffleSplit job. |
| class [TimeSeriesSplitJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/TimeSeriesSplitJobSendRequestModel.md) | Represents the submission request for a TimeSeriesSplit job. |
| class [TrainTestSplitJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/TrainTestSplitJobSendRequestModel.md) | Represents the submission request for a TrainTestSplit job. |
| class [TunedThresholdClassifierCVJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/TunedThresholdClassifierCVJobSendRequestModel.md) | Represents the submission request for a TunedThresholdClassifierCV job. |
| class [ValidationCurveDisplayJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/ValidationCurveDisplayJobSendRequestModel.md) | Represents the submission request for a ValidationCurveDisplay job. |
| class [ValidationCurveJobSendRequestModel](./ParallelModel.Sdk.ML.ModelSelection.Models.Requests/ValidationCurveJobSendRequestModel.md) | Represents the submission request for a ValidationCurve job. |

## ParallelModel.Sdk.ML.NaiveBayes namespace

| public type | description |
| --- | --- |
| class [ParallelModelNaiveBayesClient](./ParallelModel.Sdk.ML.NaiveBayes/ParallelModelNaiveBayesClient.md) | Provides operations for submitting and managing ParallelModel naive Bayes jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.NaiveBayes.Models.Requests namespace

| public type | description |
| --- | --- |
| class [BernoulliNBJobSendRequestModel](./ParallelModel.Sdk.ML.NaiveBayes.Models.Requests/BernoulliNBJobSendRequestModel.md) | Represents the submission request for a BernoulliNB job. |
| class [CategoricalNBJobSendRequestModel](./ParallelModel.Sdk.ML.NaiveBayes.Models.Requests/CategoricalNBJobSendRequestModel.md) | Represents the submission request for a CategoricalNB job. |
| class [ComplementNBJobSendRequestModel](./ParallelModel.Sdk.ML.NaiveBayes.Models.Requests/ComplementNBJobSendRequestModel.md) | Represents the submission request for a ComplementNB job. |
| class [GaussianNBJobSendRequestModel](./ParallelModel.Sdk.ML.NaiveBayes.Models.Requests/GaussianNBJobSendRequestModel.md) | Represents the submission request for a GaussianNB job. |
| interface [IParallelModelNaiveBayesSendRequest](./ParallelModel.Sdk.ML.NaiveBayes.Models.Requests/IParallelModelNaiveBayesSendRequest.md) | Marker for supported NaiveBayes job/send requests. |
| class [MultinomialNBJobSendRequestModel](./ParallelModel.Sdk.ML.NaiveBayes.Models.Requests/MultinomialNBJobSendRequestModel.md) | Represents the submission request for a MultinomialNB job. |
| class [ParallelModelNaiveBayesOutputModel](./ParallelModel.Sdk.ML.NaiveBayes.Models.Requests/ParallelModelNaiveBayesOutputModel.md) | Contains output metadata requested for ParallelModel naive Bayes jobs. |

## ParallelModel.Sdk.ML.Neighbors namespace

| public type | description |
| --- | --- |
| class [ParallelModelNeighborsClient](./ParallelModel.Sdk.ML.Neighbors/ParallelModelNeighborsClient.md) | Provides operations for submitting and managing ParallelModel neighbors jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.Neighbors.Models.Requests namespace

| public type | description |
| --- | --- |
| interface [IParallelModelNeighborsSendRequest](./ParallelModel.Sdk.ML.Neighbors.Models.Requests/IParallelModelNeighborsSendRequest.md) | Marker for supported Neighbors job/send requests. |
| class [KernelDensityJobSendRequestModel](./ParallelModel.Sdk.ML.Neighbors.Models.Requests/KernelDensityJobSendRequestModel.md) | Represents the submission request for a KernelDensity job. |
| class [KNeighborsClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.Neighbors.Models.Requests/KNeighborsClassifierJobSendRequestModel.md) | Represents the submission request for a KNeighborsClassifier job. |
| class [KNeighborsRegressorJobSendRequestModel](./ParallelModel.Sdk.ML.Neighbors.Models.Requests/KNeighborsRegressorJobSendRequestModel.md) | Represents the submission request for a KNeighborsRegressor job. |
| class [KNeighborsTransformerJobSendRequestModel](./ParallelModel.Sdk.ML.Neighbors.Models.Requests/KNeighborsTransformerJobSendRequestModel.md) | Represents the submission request for a KNeighborsTransformer job. |
| class [LocalOutlierFactorJobSendRequestModel](./ParallelModel.Sdk.ML.Neighbors.Models.Requests/LocalOutlierFactorJobSendRequestModel.md) | Represents the submission request for a LocalOutlierFactor job. |
| class [NearestCentroidJobSendRequestModel](./ParallelModel.Sdk.ML.Neighbors.Models.Requests/NearestCentroidJobSendRequestModel.md) | Represents the submission request for a NearestCentroid job. |
| class [NeighborhoodComponentsAnalysisJobSendRequestModel](./ParallelModel.Sdk.ML.Neighbors.Models.Requests/NeighborhoodComponentsAnalysisJobSendRequestModel.md) | Represents the submission request for a NeighborhoodComponentsAnalysis job. |
| class [ParallelModelNeighborsOutputModel](./ParallelModel.Sdk.ML.Neighbors.Models.Requests/ParallelModelNeighborsOutputModel.md) | Contains output metadata requested for ParallelModel neighbors jobs. |
| class [RadiusNeighborsClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.Neighbors.Models.Requests/RadiusNeighborsClassifierJobSendRequestModel.md) | Represents the submission request for a RadiusNeighborsClassifier job. |
| class [RadiusNeighborsRegressorJobSendRequestModel](./ParallelModel.Sdk.ML.Neighbors.Models.Requests/RadiusNeighborsRegressorJobSendRequestModel.md) | Represents the submission request for a RadiusNeighborsRegressor job. |
| class [RadiusNeighborsTransformerJobSendRequestModel](./ParallelModel.Sdk.ML.Neighbors.Models.Requests/RadiusNeighborsTransformerJobSendRequestModel.md) | Represents the submission request for a RadiusNeighborsTransformer job. |

## ParallelModel.Sdk.ML.NeuralNetwork namespace

| public type | description |
| --- | --- |
| class [ParallelModelNeuralNetworkClient](./ParallelModel.Sdk.ML.NeuralNetwork/ParallelModelNeuralNetworkClient.md) | Provides operations for submitting and managing ParallelModel neural network jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.NeuralNetwork.Models.Requests namespace

| public type | description |
| --- | --- |
| class [BernoulliRBMJobSendRequestModel](./ParallelModel.Sdk.ML.NeuralNetwork.Models.Requests/BernoulliRBMJobSendRequestModel.md) | Represents the submission request for a BernoulliRBM job. |
| interface [IParallelModelNeuralNetworkSendRequest](./ParallelModel.Sdk.ML.NeuralNetwork.Models.Requests/IParallelModelNeuralNetworkSendRequest.md) | Marker for supported NeuralNetwork job/send requests. |
| class [MLPClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.NeuralNetwork.Models.Requests/MLPClassifierJobSendRequestModel.md) | Represents the submission request for a MLPClassifier job. |
| class [MLPRegressorJobSendRequestModel](./ParallelModel.Sdk.ML.NeuralNetwork.Models.Requests/MLPRegressorJobSendRequestModel.md) | Represents the submission request for a MLPRegressor job. |
| class [ParallelModelNeuralNetworkOutputModel](./ParallelModel.Sdk.ML.NeuralNetwork.Models.Requests/ParallelModelNeuralNetworkOutputModel.md) | Contains output metadata requested for ParallelModel neural network jobs. |

## ParallelModel.Sdk.ML.Pipeline namespace

| public type | description |
| --- | --- |
| interface [IPipelineStep](./ParallelModel.Sdk.ML.Pipeline/IPipelineStep.md) | Describes a configurable pipeline step. |
| class [ParallelModelPipeline](./ParallelModel.Sdk.ML.Pipeline/ParallelModelPipeline.md) | Configures and executes a sequence of machine learning pipeline steps. |
| class [ParallelModelPipelineClient](./ParallelModel.Sdk.ML.Pipeline/ParallelModelPipelineClient.md) | Creates pipelines and coordinates job submission throttling. |
| static class [PipelineSteps](./ParallelModel.Sdk.ML.Pipeline/PipelineSteps.md) | Provides factory methods for creating machine learning pipeline steps. |

## ParallelModel.Sdk.ML.Pipeline.Models namespace

| public type | description |
| --- | --- |
| record [PipelineArtifactReference](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineArtifactReference.md) | Identifies an extracted artifact and its associated dataset schema. |
| class [PipelineCallbacks](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineCallbacks.md) | Contains optional callbacks for pipeline responses, completion and errors. |
| enum [PipelineDataKind](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineDataKind.md) | Identifies the kind of data in a dataset or feature representation. |
| record [PipelineDatasetDownloadResponse](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineDatasetDownloadResponse.md) | Contains metadata for a dataset download without the file contents. |
| record [PipelineDatasetInspectionOptions](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineDatasetInspectionOptions.md) | Schema overrides for dataset inspection. Target is required when generation metadata cannot identify it. |
| record [PipelineDatasetMetadata](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineDatasetMetadata.md) | Contains file metadata and the inspected dataset schema. |
| record [PipelineDatasetReference](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineDatasetReference.md) | Identifies a dataset blob and its feature schema. |
| enum [PipelineExecutionStatus](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineExecutionStatus.md) | Identifies the outcome of a pipeline execution. |
| record [PipelineExtractedArtifact](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineExtractedArtifact.md) | Identifies an extracted artifact and its role in a job. |
| record [PipelineFailure](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineFailure.md) | Describes an operation failure and its retry state. |
| record [PipelineInput](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineInput.md) | Identifies the model and initial dataset for a pipeline. |
| record [PipelineJobResult](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineJobResult.md) | Contains the responses, artifacts and failures recorded for a pipeline job. |
| enum [PipelineMode](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineMode.md) | Defines the available pipeline execution modes. |
| record [PipelineModelReference](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineModelReference.md) | Identifies a trained model artifact and the schema required for inference. |
| enum [PipelineOperation](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineOperation.md) | Identifies operations reported through pipeline response events. |
| record [PipelineOptions](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineOptions.md) | Configures execution mode, encryption, compute size and timeouts for a pipeline. |
| enum [PipelinePartition](./ParallelModel.Sdk.ML.Pipeline.Models/PipelinePartition.md) | Identifies the dataset partition associated with an operation. |
| record [PipelinePartitionSet](./ParallelModel.Sdk.ML.Pipeline.Models/PipelinePartitionSet.md) | Contains the training and test artifact references. |
| enum [PipelinePredictionInputKind](./ParallelModel.Sdk.ML.Pipeline.Models/PipelinePredictionInputKind.md) | Indicates whether inference inputs are raw or already transformed. |
| record [PipelineResponseEvent](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineResponseEvent.md) | Represents an observed API response during pipeline execution. |
| delegate [PipelineResponseHandler](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineResponseHandler.md) | Represents an asynchronous handler for a pipeline response event. |
| record [PipelineRunResult](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineRunResult.md) | Contains the final outcome and outputs of a pipeline run. |
| enum [PipelineStepKind](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineStepKind.md) | Classifies the purpose of a pipeline step. |
| record [PipelineStepResult](./ParallelModel.Sdk.ML.Pipeline.Models/PipelineStepResult.md) | Contains the execution outcome and outputs of a pipeline step. |

## ParallelModel.Sdk.ML.Predict namespace

| public type | description |
| --- | --- |
| class [ParallelModelPredictClient](./ParallelModel.Sdk.ML.Predict/ParallelModelPredictClient.md) | Submits inference requests for a trained model through the ParallelModel API. |

## ParallelModel.Sdk.ML.Predict.Models.Requests namespace

| public type | description |
| --- | --- |
| interface [IParallelModelPredictSendRequest](./ParallelModel.Sdk.ML.Predict.Models.Requests/IParallelModelPredictSendRequest.md) | Marks request models accepted by the ParallelModel predict job submission API. |
| class [PredictJobSendRequestModel](./ParallelModel.Sdk.ML.Predict.Models.Requests/PredictJobSendRequestModel.md) | Represents the submission request for a ParallelModel predict job. |

## ParallelModel.Sdk.ML.Preprocessing namespace

| public type | description |
| --- | --- |
| class [ParallelModelPreprocessingClient](./ParallelModel.Sdk.ML.Preprocessing/ParallelModelPreprocessingClient.md) | Provides operations for submitting and managing ParallelModel preprocessing jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.Preprocessing.Models namespace

| public type | description |
| --- | --- |
| abstract class [ParallelModelPreprocessingCancelResponseModel](./ParallelModel.Sdk.ML.Preprocessing.Models/ParallelModelPreprocessingCancelResponseModel.md) | Represents the response to a ParallelModel preprocessing cancellation operation. |
| class [ParallelModelPreprocessingExtractResponseModel](./ParallelModel.Sdk.ML.Preprocessing.Models/ParallelModelPreprocessingExtractResponseModel.md) | Represents the response to extraction of a ParallelModel preprocessing artifact. |
| class [ParallelModelPreprocessingLogResponseModel](./ParallelModel.Sdk.ML.Preprocessing.Models/ParallelModelPreprocessingLogResponseModel.md) | Represents a log entry for a ParallelModel preprocessing job. |
| class [ParallelModelPreprocessingResultResponseModel](./ParallelModel.Sdk.ML.Preprocessing.Models/ParallelModelPreprocessingResultResponseModel.md) | Contains the reported result of a ParallelModel preprocessing job. |
| class [ParallelModelPreprocessingSendResponseModel](./ParallelModel.Sdk.ML.Preprocessing.Models/ParallelModelPreprocessingSendResponseModel.md) | Represents the response to a ParallelModel preprocessing job submission. |
| abstract class [ParallelModelPreprocessingStatusResponseModel](./ParallelModel.Sdk.ML.Preprocessing.Models/ParallelModelPreprocessingStatusResponseModel.md) | Represents the status response for a ParallelModel preprocessing job. |

## ParallelModel.Sdk.ML.Preprocessing.Models.Requests namespace

| public type | description |
| --- | --- |
| class [FunctionTransformerJobSendRequestModel](./ParallelModel.Sdk.ML.Preprocessing.Models.Requests/FunctionTransformerJobSendRequestModel.md) | Represents the submission request for a FunctionTransformer job. |
| interface [IParallelModelPreprocessingSendRequest](./ParallelModel.Sdk.ML.Preprocessing.Models.Requests/IParallelModelPreprocessingSendRequest.md) | Marks request models accepted by the ParallelModel preprocessing job submission API. |
| class [KBinsDiscretizerJobSendRequestModel](./ParallelModel.Sdk.ML.Preprocessing.Models.Requests/KBinsDiscretizerJobSendRequestModel.md) | Represents the submission request for a KBinsDiscretizer job. |
| class [LabelBinarizeJobSendRequestModel](./ParallelModel.Sdk.ML.Preprocessing.Models.Requests/LabelBinarizeJobSendRequestModel.md) | Represents the submission request for a LabelBinarize job. |
| class [NormalizeJobSendRequestModel](./ParallelModel.Sdk.ML.Preprocessing.Models.Requests/NormalizeJobSendRequestModel.md) | Represents the submission request for a Normalize job. |
| class [OneHotEncoderJobSendRequestModel](./ParallelModel.Sdk.ML.Preprocessing.Models.Requests/OneHotEncoderJobSendRequestModel.md) | Represents the submission request for an OneHotEncoder job. |
| class [ParallelModelPreprocessingOutputModel](./ParallelModel.Sdk.ML.Preprocessing.Models.Requests/ParallelModelPreprocessingOutputModel.md) | Contains output metadata requested for ParallelModel preprocessing jobs. |
| class [QuantileTransformerJobSendRequestModel](./ParallelModel.Sdk.ML.Preprocessing.Models.Requests/QuantileTransformerJobSendRequestModel.md) | Represents the submission request for a QuantileTransformer job. |
| class [StandardScalerJobSendRequestModel](./ParallelModel.Sdk.ML.Preprocessing.Models.Requests/StandardScalerJobSendRequestModel.md) | Represents the submission request for a StandardScaler job. |

## ParallelModel.Sdk.ML.RandomProjection namespace

| public type | description |
| --- | --- |
| class [ParallelModelRandomProjectionClient](./ParallelModel.Sdk.ML.RandomProjection/ParallelModelRandomProjectionClient.md) | Provides operations for submitting and managing ParallelModel random projection jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.RandomProjection.Models.Requests namespace

| public type | description |
| --- | --- |
| class [GaussianRandomProjectionJobSendRequestModel](./ParallelModel.Sdk.ML.RandomProjection.Models.Requests/GaussianRandomProjectionJobSendRequestModel.md) | Represents the submission request for a GaussianRandomProjection job. |
| interface [IParallelModelRandomProjectionSendRequest](./ParallelModel.Sdk.ML.RandomProjection.Models.Requests/IParallelModelRandomProjectionSendRequest.md) | Marker for supported RandomProjection job/send requests. |
| class [ParallelModelRandomProjectionOutputModel](./ParallelModel.Sdk.ML.RandomProjection.Models.Requests/ParallelModelRandomProjectionOutputModel.md) | Contains output metadata requested for ParallelModel random projection jobs. |
| class [SparseRandomProjectionJobSendRequestModel](./ParallelModel.Sdk.ML.RandomProjection.Models.Requests/SparseRandomProjectionJobSendRequestModel.md) | Represents the submission request for a SparseRandomProjection job. |

## ParallelModel.Sdk.ML.Svm namespace

| public type | description |
| --- | --- |
| class [ParallelModelSvmClient](./ParallelModel.Sdk.ML.Svm/ParallelModelSvmClient.md) | Provides operations for submitting and managing ParallelModel svm jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.Svm.Models.Requests namespace

| public type | description |
| --- | --- |
| interface [IParallelModelSvmSendRequest](./ParallelModel.Sdk.ML.Svm.Models.Requests/IParallelModelSvmSendRequest.md) | Marker for supported Svm job/send requests. |
| class [L1MinCJobSendRequestModel](./ParallelModel.Sdk.ML.Svm.Models.Requests/L1MinCJobSendRequestModel.md) | Represents the submission request for a L1MinC job. |
| class [LinearSVCJobSendRequestModel](./ParallelModel.Sdk.ML.Svm.Models.Requests/LinearSVCJobSendRequestModel.md) | Represents the submission request for a LinearSVC job. |
| class [LinearSVRJobSendRequestModel](./ParallelModel.Sdk.ML.Svm.Models.Requests/LinearSVRJobSendRequestModel.md) | Represents the submission request for a LinearSVR job. |
| class [NuSVCJobSendRequestModel](./ParallelModel.Sdk.ML.Svm.Models.Requests/NuSVCJobSendRequestModel.md) | Represents the submission request for a NuSVC job. |
| class [NuSVRJobSendRequestModel](./ParallelModel.Sdk.ML.Svm.Models.Requests/NuSVRJobSendRequestModel.md) | Represents the submission request for a NuSVR job. |
| class [OneClassSVMJobSendRequestModel](./ParallelModel.Sdk.ML.Svm.Models.Requests/OneClassSVMJobSendRequestModel.md) | Represents the submission request for an OneClassSVM job. |
| class [ParallelModelSvmOutputModel](./ParallelModel.Sdk.ML.Svm.Models.Requests/ParallelModelSvmOutputModel.md) | Contains output metadata requested for ParallelModel svm jobs. |
| class [SVCJobSendRequestModel](./ParallelModel.Sdk.ML.Svm.Models.Requests/SVCJobSendRequestModel.md) | Represents the submission request for a SVC job. |
| class [SVRJobSendRequestModel](./ParallelModel.Sdk.ML.Svm.Models.Requests/SVRJobSendRequestModel.md) | Represents the submission request for a SVR job. |

## ParallelModel.Sdk.ML.Tree namespace

| public type | description |
| --- | --- |
| class [ParallelModelTreeClient](./ParallelModel.Sdk.ML.Tree/ParallelModelTreeClient.md) | Provides operations for submitting and managing ParallelModel tree jobs and retrieving their outputs. |

## ParallelModel.Sdk.ML.Tree.Models.Requests namespace

| public type | description |
| --- | --- |
| class [DecisionTreeClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.Tree.Models.Requests/DecisionTreeClassifierJobSendRequestModel.md) | Represents the submission request for a DecisionTreeClassifier job. |
| class [DecisionTreeRegressorJobSendRequestModel](./ParallelModel.Sdk.ML.Tree.Models.Requests/DecisionTreeRegressorJobSendRequestModel.md) | Represents the submission request for a DecisionTreeRegressor job. |
| class [ExtraTreeClassifierJobSendRequestModel](./ParallelModel.Sdk.ML.Tree.Models.Requests/ExtraTreeClassifierJobSendRequestModel.md) | Represents the submission request for an ExtraTreeClassifier job. |
| class [ExtraTreeRegressorJobSendRequestModel](./ParallelModel.Sdk.ML.Tree.Models.Requests/ExtraTreeRegressorJobSendRequestModel.md) | Represents the submission request for an ExtraTreeRegressor job. |
| interface [IParallelModelTreeSendRequest](./ParallelModel.Sdk.ML.Tree.Models.Requests/IParallelModelTreeSendRequest.md) | Marker for supported Tree job/send requests. |
| class [ParallelModelTreeOutputModel](./ParallelModel.Sdk.ML.Tree.Models.Requests/ParallelModelTreeOutputModel.md) | Contains output metadata requested for ParallelModel tree jobs. |

## ParallelModel.Sdk.Models namespace

| public type | description |
| --- | --- |
| abstract class [ParallelModelDatasetCancelRequestModel](./ParallelModel.Sdk.Models/ParallelModelDatasetCancelRequestModel.md) | Represents the declared success or error payload for a ParallelModel dataset cancellation operation. |

## ParallelModel.Sdk.Shared.Blob namespace

| public type | description |
| --- | --- |
| class [ParallelModelBlobClient](./ParallelModel.Sdk.Shared.Blob/ParallelModelBlobClient.md) | Provides operations for uploading, updating, downloading and deleting blobs associated with a model. |

## ParallelModel.Sdk.Shared.Blob.Models namespace

| public type | description |
| --- | --- |
| record [ParallelModelBlobResponseModel](./ParallelModel.Sdk.Shared.Blob.Models/ParallelModelBlobResponseModel.md) | Represents blob metadata returned by the API. |

## ParallelModel.Sdk.Shared.Model namespace

| public type | description |
| --- | --- |
| class [ParallelModelModelClient](./ParallelModel.Sdk.Shared.Model/ParallelModelModelClient.md) | Provides model creation, retrieval, listing and deletion operations through the authentication API. |

## ParallelModel.Sdk.Shared.Model.Models namespace

| public type | description |
| --- | --- |
| [Flags] enum [ModelAccessType](./ParallelModel.Sdk.Shared.Model.Models/ModelAccessType.md) | Specifies the combinable access types for a model. |
| enum [ModelEnvironment](./ParallelModel.Sdk.Shared.Model.Models/ModelEnvironment.md) | Specifies the environment of a model. |
| enum [ModelStatus](./ParallelModel.Sdk.Shared.Model.Models/ModelStatus.md) | Specifies whether a model is enabled or disabled. |
| enum [ModelType](./ParallelModel.Sdk.Shared.Model.Models/ModelType.md) | Specifies the type of model. |
| class [ParallelModelCreateRequestModel](./ParallelModel.Sdk.Shared.Model.Models/ParallelModelCreateRequestModel.md) | Represents the configuration supplied when creating a model. |
| class [ParallelModelGetAllResponseModel](./ParallelModel.Sdk.Shared.Model.Models/ParallelModelGetAllResponseModel.md) | Represents the response containing a collection of models. |
| class [ParallelModelModelResponseModel](./ParallelModel.Sdk.Shared.Model.Models/ParallelModelModelResponseModel.md) | Represents the model metadata returned by the model API. |

<!-- DO NOT EDIT: generated by xmldocmd for ParallelModel.Sdk.dll -->
