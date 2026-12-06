[**ParallelModel TypeScript SDK**](../index.md)

***

# Class: PipelineSteps

Defined in: [pipeline.ts:450](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L450)

Factory methods for creating dataset, selection, transformation, training and prediction step descriptors.

## Constructors

### Constructor

> **new PipelineSteps**(): `PipelineSteps`

#### Returns

`PipelineSteps`

## Methods

### datasetExisting()

> `static` **datasetExisting**(`blobId`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:495](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L495)

Creates a step that reuses an existing dataset blob without uploading it again.

#### Parameters

##### blobId

`string` \| [`PipelineDatasetReference`](../interfaces/PipelineDatasetReference.md)

UUID of the stored blob.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### datasetGenerate()

> `static` **datasetGenerate**\<`T`\>(`packageType`, `algorithmType`, `algorithmParams`, `callbacks?`, `targetColumn?`, `dataKind?`, `artifactPath?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:464](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L464)

Creates a dataset generation step from a package, algorithm and parameter object.

#### Type Parameters

##### T

`T`

Type of the dataset algorithm parameters.

#### Parameters

##### packageType

`string`

Dataset provider package identifier.

##### algorithmType

`string`

Dataset algorithm identifier.

##### algorithmParams

`T`

Parameters supplied to the dataset algorithm.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

##### targetColumn?

`string`

Name of the target or label column.

##### dataKind?

[`PipelineDataKind`](../enumerations/PipelineDataKind.md)

Classification of the dataset's feature data.

##### artifactPath?

`string`

Path of a file within the job artifact.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### datasetGenerateRequest()

> `static` **datasetGenerateRequest**\<`T`\>(`algorithmType`, `factory`, `callbacks?`, `targetColumn?`, `dataKind?`, `artifactPath?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:477](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L477)

Creates a dataset generation step using a caller-provided request factory.

#### Type Parameters

##### T

`T`

Type of the dataset algorithm parameters.

#### Parameters

##### algorithmType

`string`

Dataset algorithm identifier.

##### factory

(`name`) => [`ParallelModelDatasetSendRequestModel`](../interfaces/ParallelModelDatasetSendRequestModel.md)\<`T`\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

##### targetColumn?

`string`

Name of the target or label column.

##### dataKind?

[`PipelineDataKind`](../enumerations/PipelineDataKind.md)

Classification of the dataset's feature data.

##### artifactPath?

`string`

Path of a file within the job artifact.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### datasetUpload()

> `static` **datasetUpload**(`source`, `targetColumn?`, `callbacks?`, `dataKind?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:487](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L487)

Creates a step that uploads a dataset before downloading and inspecting it.

#### Parameters

##### source

[`UploadSource`](../type-aliases/UploadSource.md)

Upload source: Node.js file path, Blob, or named byte array.

##### targetColumn?

`string`

Name of the target or label column.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

##### dataKind?

[`PipelineDataKind`](../enumerations/PipelineDataKind.md)

Classification of the dataset's feature data.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### decomposition()

> `static` **decomposition**(`factory`, `outputArtifact`, `resolveSchema`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:587](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L587)

Creates a decomposition transformation step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelineArtifactReference`](../interfaces/PipelineArtifactReference.md), [`IParallelModelDecompositionSendRequest`](../type-aliases/IParallelModelDecompositionSendRequest.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### outputArtifact

`string`

Expected output artifact file name or path used for selection.

##### resolveSchema

`SchemaResolver`

Callback that resolves the feature schema from a transformation job result.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### ensemble()

> `static` **ensemble**(`factory`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:627](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L627)

Creates a ensemble training step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelinePartitionSet`](../interfaces/PipelinePartitionSet.md), [`IParallelModelEnsembleSendRequest`](../type-aliases/IParallelModelEnsembleSendRequest.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### featureExtraction()

> `static` **featureExtraction**(`factory`, `outputArtifact`, `resolveSchema`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:557](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L557)

Creates a feature extraction transformation step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelineArtifactReference`](../interfaces/PipelineArtifactReference.md), [`IParallelModelFeatureExtractionSendRequest`](../type-aliases/IParallelModelFeatureExtractionSendRequest.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### outputArtifact

`string`

Expected output artifact file name or path used for selection.

##### resolveSchema

`SchemaResolver`

Callback that resolves the feature schema from a transformation job result.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### featureSelection()

> `static` **featureSelection**(`factory`, `outputArtifact`, `resolveSchema`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:577](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L577)

Creates a feature selection transformation step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelineArtifactReference`](../interfaces/PipelineArtifactReference.md), [`IParallelModelFeatureSelectionSendRequest`](../type-aliases/IParallelModelFeatureSelectionSendRequest.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### outputArtifact

`string`

Expected output artifact file name or path used for selection.

##### resolveSchema

`SchemaResolver`

Callback that resolves the feature schema from a transformation job result.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### gaussianProcess()

> `static` **gaussianProcess**(`factory`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:651](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L651)

Creates a gaussian process training step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelinePartitionSet`](../interfaces/PipelinePartitionSet.md), [`IParallelModelGaussianProcessSendRequest`](../type-aliases/IParallelModelGaussianProcessSendRequest.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### impute()

> `static` **impute**(`factory`, `callbacks?`, `outputArtifact?`, `resolveSchema?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:537](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L537)

Creates a impute transformation step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelineArtifactReference`](../interfaces/PipelineArtifactReference.md), [`IParallelModelImputeSendRequest`](../type-aliases/IParallelModelImputeSendRequest.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

##### outputArtifact?

`string` = `'imputed.csv'`

Expected output artifact file name or path used for selection.

##### resolveSchema?

`SchemaResolver`

Callback that resolves the feature schema from a transformation job result.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### isotonic()

> `static` **isotonic**(`factory`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:667](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L667)

Creates a isotonic training step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelinePartitionSet`](../interfaces/PipelinePartitionSet.md), [`IsotonicRegressionJobSendRequestModel`](../interfaces/IsotonicRegressionJobSendRequestModel.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### kernelRidge()

> `static` **kernelRidge**(`factory`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:659](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L659)

Creates a kernel ridge training step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelinePartitionSet`](../interfaces/PipelinePartitionSet.md), [`KernelRidgeJobSendRequestModel`](../interfaces/KernelRidgeJobSendRequestModel.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### linearModel()

> `static` **linearModel**(`factory`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:619](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L619)

Creates a linear model training step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelinePartitionSet`](../interfaces/PipelinePartitionSet.md), [`IParallelModelLinearModelSendRequest`](../type-aliases/IParallelModelLinearModelSendRequest.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### modelSelection()

> `static` **modelSelection**(`factory`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:503](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L503)

Creates the required train/test split step from a request factory.

#### Parameters

##### factory

`Factory`\<[`PipelineDatasetReference`](../interfaces/PipelineDatasetReference.md), [`TrainTestSplitJobSendRequestModel`](../interfaces/TrainTestSplitJobSendRequestModel.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### naiveBayes()

> `static` **naiveBayes**(`factory`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:635](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L635)

Creates a naive bayes training step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelinePartitionSet`](../interfaces/PipelinePartitionSet.md), [`IParallelModelNaiveBayesSendRequest`](../type-aliases/IParallelModelNaiveBayesSendRequest.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### neighbors()

> `static` **neighbors**(`factory`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:643](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L643)

Creates a neighbors training step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelinePartitionSet`](../interfaces/PipelinePartitionSet.md), [`IParallelModelNeighborsSendRequest`](../type-aliases/IParallelModelNeighborsSendRequest.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### neuralNetwork()

> `static` **neuralNetwork**(`factory`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:611](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L611)

Creates a neural network training step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelinePartitionSet`](../interfaces/PipelinePartitionSet.md), [`IParallelModelNeuralNetworkSendRequest`](../type-aliases/IParallelModelNeuralNetworkSendRequest.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### predict()

> `static` **predict**(`inferenceType`, `inputValues`, `inputKind?`, `callbacks?`, `requestTimeoutSeconds?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:516](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L516)

Creates a final inference step for a single numeric row.

#### Parameters

##### inferenceType

`string`

Inference operation: Auto, Predict, PredictProba, DecisionFunction or Transform.

##### inputValues

readonly `number`[]

One numeric prediction row in the trained model's feature order.

##### inputKind?

[`PipelinePredictionInputKind`](../enumerations/PipelinePredictionInputKind.md) = `PipelinePredictionInputKind.Transformed`

Whether prediction rows represent raw or already transformed input.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

##### requestTimeoutSeconds?

`number` = `200`

Requested server-side execution timeout, in seconds.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### predictRows()

> `static` **predictRows**(`inferenceType`, `rows`, `inputKind?`, `callbacks?`, `requestTimeoutSeconds?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:527](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L527)

Creates a final inference step for one or more rows; raw input requires a model that accepts raw features.

#### Parameters

##### inferenceType

`string`

Inference operation: Auto, Predict, PredictProba, DecisionFunction or Transform.

##### rows

readonly (readonly `unknown`[])[]

Prediction rows in the same feature order as the trained model.

##### inputKind?

[`PipelinePredictionInputKind`](../enumerations/PipelinePredictionInputKind.md) = `PipelinePredictionInputKind.Transformed`

Whether prediction rows represent raw or already transformed input.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

##### requestTimeoutSeconds?

`number` = `200`

Requested server-side execution timeout, in seconds.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### preprocessing()

> `static` **preprocessing**(`factory`, `callbacks?`, `outputArtifact?`, `resolveSchema?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:547](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L547)

Creates a preprocessing transformation step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelineArtifactReference`](../interfaces/PipelineArtifactReference.md), [`IParallelModelPreprocessingSendRequest`](../type-aliases/IParallelModelPreprocessingSendRequest.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

##### outputArtifact?

`string` = `'transformed.csv'`

Expected output artifact file name or path used for selection.

##### resolveSchema?

`SchemaResolver`

Callback that resolves the feature schema from a transformation job result.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### randomProjection()

> `static` **randomProjection**(`factory`, `outputArtifact`, `resolveSchema`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:567](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L567)

Creates a random projection transformation step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelineArtifactReference`](../interfaces/PipelineArtifactReference.md), [`IParallelModelRandomProjectionSendRequest`](../type-aliases/IParallelModelRandomProjectionSendRequest.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### outputArtifact

`string`

Expected output artifact file name or path used for selection.

##### resolveSchema

`SchemaResolver`

Callback that resolves the feature schema from a transformation job result.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### svm()

> `static` **svm**(`factory`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:603](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L603)

Creates a svm training step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelinePartitionSet`](../interfaces/PipelinePartitionSet.md), [`IParallelModelSvmSendRequest`](../type-aliases/IParallelModelSvmSendRequest.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().

***

### tree()

> `static` **tree**(`factory`, `callbacks?`): [`IPipelineStep`](../interfaces/IPipelineStep.md)

Defined in: [pipeline.ts:595](https://github.com/parallelmodel/parallelmodel-typescript/blob/c430ec1957fde1b16436f5bac09e9e9f94112605/parallelmodel.sdk/src/pipeline.ts#L595)

Creates a tree training step using the supplied request factory.

#### Parameters

##### factory

`Factory`\<[`PipelinePartitionSet`](../interfaces/PipelinePartitionSet.md), [`IParallelModelTreeSendRequest`](../type-aliases/IParallelModelTreeSendRequest.md)\>

Callback that builds the request from the current input reference and generated output name, or output name alone for dataset generation.

##### callbacks?

[`PipelineCallbacks`](../interfaces/PipelineCallbacks.md)

Optional pipeline lifecycle and operation-specific callbacks.

#### Returns

[`IPipelineStep`](../interfaces/IPipelineStep.md)

A step descriptor to supply to pipeline.configure().
