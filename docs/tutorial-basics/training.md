---
title: "12 · Machine learning algorithms and model training"
sidebar_position: 12
---

Train a classifier on distinct train/test blobs from lesson 05, without independently fitted transformations. The example uses the same feature names and target in both files. These functions expose individual model families, not a single opaque training call. The typed requests below use the SDK contracts and representative parameters from the supplied integration tests. Regression and isotonic examples need different datasets; they are not classification substitutes.

| API trainer value | Algorithm | Task |
| --- | --- | --- |
| `tree` | DecisionTreeClassifier | Classification |
| `svm` | LinearSVC | Classification |
| `naiveBayes` | GaussianNB | Classification |
| `neighbors` | KNeighborsClassifier | Classification |
| `gaussianProcess` | GaussianProcessClassifier | Classification |
| `neuralNetwork` | MLPClassifier | Classification |
| `ensemble` | AdaBoostClassifier | Classification |
| `kernelRidge` | KernelRidge | Regression |
| `isotonic` | IsotonicRegression | Regression |
| `linearModel` | LogisticRegression | Classification |
| `cluster` | KMeans | Text clustering (separate contract) |

Create `lib/training.ts`:

```ts
import { client, model, size, key } from "./shared";
import { finish, extractFile, type JobApi } from "./jobs";
import { name } from "./transform-common";

import type { DecisionTreeClassifierJobSendRequestModel } from "@parallelmodel/sdk";
export function treeRequest(train: string, test: string, features: string[], target: string, outputName = name("tree")): DecisionTreeClassifierJobSendRequestModel {
  return {
    input: {
        train_blob_id: train,
        test_blob_id: test,
        classifier_type: "DecisionTreeClassifier",
        classifier_params: {
            criterion: "gini",
            splitter: "best",
            random_state: 42
        },
        feature_columns: features,
        file_format: "csv",
        target_column: target,
        tree_artifacts: {
            plot_max_depth: 4,
            text_max_depth: 10,
            dot_max_depth: null,
            precision: 3,
            filled: true,
            rounded: true,
            node_ids: true,
            proportion: false,
            fontsize: 8
        }
    },
    output: { name: outputName, tags: ["pipeline", "tree"] },
    request_timeout_seconds: 300
  };
}

import type { LinearSVCJobSendRequestModel } from "@parallelmodel/sdk";
export function svmRequest(train: string, test: string, features: string[], target: string, outputName = name("svm")): LinearSVCJobSendRequestModel {
  return {
    input: {
        train_blob_id: train,
        test_blob_id: test,
        classifier_type: "LinearSVC",
        classifier_params: {},
        feature_columns: features,
        file_format: "csv",
        target_column: target,
        generate_graphs: true
    },
    output: { name: outputName, tags: ["pipeline", "svm"] },
    request_timeout_seconds: 300
  };
}

import type { GaussianNBJobSendRequestModel } from "@parallelmodel/sdk";
export function naiveBayesRequest(train: string, test: string, features: string[], target: string, outputName = name("naiveBayes")): GaussianNBJobSendRequestModel {
  return {
    input: {
        train_blob_id: train,
        test_blob_id: test,
        classifier_type: "GaussianNB",
        classifier_params: {
            var_smoothing: 1e-9
        },
        feature_columns: features,
        file_format: "csv",
        target_column: target
    },
    output: { name: outputName, tags: ["pipeline", "naivebayes"] },
    request_timeout_seconds: 300
  };
}

import type { KNeighborsClassifierJobSendRequestModel } from "@parallelmodel/sdk";
export function neighborsRequest(train: string, test: string, features: string[], target: string, outputName = name("neighbors")): KNeighborsClassifierJobSendRequestModel {
  return {
    input: {
        train_blob_id: train,
        test_blob_id: test,
        classifier_type: "KNeighborsClassifier",
        classifier_params: {
            n_neighbors: 5,
            weights: "distance"
        },
        feature_columns: features,
        file_format: "csv",
        target_column: target,
        generate_graphs: true
    },
    output: { name: outputName, tags: ["pipeline", "neighbors"] },
    request_timeout_seconds: 300
  };
}

import type { GaussianProcessClassifierJobSendRequestModel } from "@parallelmodel/sdk";
export function gaussianProcessRequest(train: string, test: string, features: string[], target: string, outputName = name("gaussianProcess")): GaussianProcessClassifierJobSendRequestModel {
  return {
    input: {
        train_blob_id: train,
        test_blob_id: test,
        classifier_type: "GaussianProcessClassifier",
        classifier_params: {
            kernel: {
                name: "RBF",
                params: {
                    length_scale: 1.0
                }
            },
            max_iter_predict: 100,
            random_state: 42
        },
        feature_columns: features,
        file_format: "csv",
        target_column: target,
        generate_graphs: true
    },
    output: { name: outputName, tags: ["pipeline", "gaussianprocess"] },
    request_timeout_seconds: 300
  };
}

import type { MLPClassifierJobSendRequestModel } from "@parallelmodel/sdk";
export function neuralNetworkRequest(train: string, test: string, features: string[], target: string, outputName = name("neuralNetwork")): MLPClassifierJobSendRequestModel {
  return {
    input: {
        train_blob_id: train,
        test_blob_id: test,
        classifier_type: "MLPClassifier",
        classifier_params: {
            hidden_layer_sizes: [100],
            solver: "adam",
            max_iter: 500,
            random_state: 42
        },
        feature_columns: features,
        target_column: target,
        file_format: "csv"
    },
    output: { name: outputName, tags: ["pipeline", "neuralnetwork"] },
    request_timeout_seconds: 300
  };
}

import type { AdaBoostClassifierJobSendRequestModel } from "@parallelmodel/sdk";
export function ensembleRequest(train: string, test: string, features: string[], target: string, outputName = name("ensemble")): AdaBoostClassifierJobSendRequestModel {
  return {
    input: {
        train_blob_id: train,
        test_blob_id: test,
        classifier_type: "AdaBoostClassifier",
        classifier_params: {
            n_estimators: 15,
            learning_rate: 0.75,
            estimator: {
                name: "base_tree",
                estimator_type: "DecisionTreeClassifier",
                estimator_params: {
                    max_depth: 2
                }
            }
        },
        feature_columns: features,
        file_format: "csv",
        data_type: "numeric_table",
        target_column: target,
        generate_graphs: true
    },
    output: { name: outputName, tags: ["pipeline", "ensemble"] },
    request_timeout_seconds: 1800
  };
}

import type { KernelRidgeJobSendRequestModel } from "@parallelmodel/sdk";
export function kernelRidgeRequest(train: string, test: string, features: string[], target: string, outputName = name("kernelRidge")): KernelRidgeJobSendRequestModel {
  return {
    input: {
        train_blob_id: train,
        test_blob_id: test,
        classifier_type: "KernelRidge",
        classifier_params: {
            alpha: 1.0,
            kernel: "rbf",
            gamma: 0.1
        },
        feature_columns: features,
        file_format: "csv",
        target_column: target
    },
    output: { name: outputName, tags: ["pipeline", "kernelridge"] },
    request_timeout_seconds: 300
  };
}

import type { IsotonicRegressionJobSendRequestModel } from "@parallelmodel/sdk";
export function isotonicRequest(train: string, test: string, features: string[], target: string, outputName = name("isotonic")): IsotonicRegressionJobSendRequestModel {
  return {
    input: {
        train_blob_id: train,
        test_blob_id: test,
        classifier_type: "IsotonicRegression",
        classifier_params: {
            increasing: true,
            out_of_bounds: "clip"
        },
        feature_columns: features,
        file_format: "csv",
        target_column: target
    },
    output: { name: outputName, tags: ["pipeline", "isotonic"] },
    request_timeout_seconds: 300
  };
}

import type { LogisticRegressionJobSendRequestModel } from "@parallelmodel/sdk";
export function linearModelRequest(train: string, test: string, features: string[], target: string, outputName = name("linear-model")): LogisticRegressionJobSendRequestModel {
  return { input: { train_blob_id: train, test_blob_id: test, classifier_type: "LogisticRegression",
    classifier_params: { max_iter: 1000, random_state: 42 }, feature_columns: features,
    target_column: target, file_format: "csv", generate_graphs: false }, output: { name: outputName } };
}

export const trainingApis: Record<string, JobApi> = {
  tree: client.treeClient,
  svm: client.svmClient,
  naiveBayes: client.naiveBayesClient,
  neighbors: client.neighborsClient,
  gaussianProcess: client.gaussianProcessClient,
  neuralNetwork: client.neuralNetworkClient,
  ensemble: client.ensembleClient,
  kernelRidge: client.kernelRidgeClient,
  isotonic: client.isotonicClient,
  linearModel: client.linearModelClient,
};
export async function trainModel(algorithm: string, train: string, test: string, features: string[], target: string) {
  if (train === test) throw new Error("Training and test blobs must differ");
  switch (algorithm) {
    case "tree": {
      const api = client.treeClient;
      const done = await finish(api, await api.sendAsync(model, treeRequest(train, test, features, target), size, key, key, key));
      return { ...done, modelBlobId: await extractFile(api, done.jobId, "model.joblib"), features, target };
    }
    case "svm": {
      const api = client.svmClient;
      const done = await finish(api, await api.sendAsync(model, svmRequest(train, test, features, target), size, key, key, key));
      return { ...done, modelBlobId: await extractFile(api, done.jobId, "model.joblib"), features, target };
    }
    case "naiveBayes": {
      const api = client.naiveBayesClient;
      const done = await finish(api, await api.sendAsync(model, naiveBayesRequest(train, test, features, target), size, key, key, key));
      return { ...done, modelBlobId: await extractFile(api, done.jobId, "model.joblib"), features, target };
    }
    case "neighbors": {
      const api = client.neighborsClient;
      const done = await finish(api, await api.sendAsync(model, neighborsRequest(train, test, features, target), size, key, key, key));
      return { ...done, modelBlobId: await extractFile(api, done.jobId, "model.joblib"), features, target };
    }
    case "gaussianProcess": {
      const api = client.gaussianProcessClient;
      const done = await finish(api, await api.sendAsync(model, gaussianProcessRequest(train, test, features, target), size, key, key, key));
      return { ...done, modelBlobId: await extractFile(api, done.jobId, "model.joblib"), features, target };
    }
    case "neuralNetwork": {
      const api = client.neuralNetworkClient;
      const done = await finish(api, await api.sendAsync(model, neuralNetworkRequest(train, test, features, target), size, key, key, key));
      return { ...done, modelBlobId: await extractFile(api, done.jobId, "model.joblib"), features, target };
    }
    case "ensemble": {
      const api = client.ensembleClient;
      const done = await finish(api, await api.sendAsync(model, ensembleRequest(train, test, features, target), size, key, key, key));
      return { ...done, modelBlobId: await extractFile(api, done.jobId, "model.joblib"), features, target };
    }
    case "kernelRidge": {
      const api = client.kernelRidgeClient;
      const done = await finish(api, await api.sendAsync(model, kernelRidgeRequest(train, test, features, target), size, key, key, key));
      return { ...done, modelBlobId: await extractFile(api, done.jobId, "model.joblib"), features, target };
    }
    case "isotonic": {
      const api = client.isotonicClient;
      const done = await finish(api, await api.sendAsync(model, isotonicRequest(train, test, features, target), size, key, key, key));
      return { ...done, modelBlobId: await extractFile(api, done.jobId, "model.joblib"), features, target };
    }
    case "linearModel": {
      const api = client.linearModelClient;
      const done = await finish(api, await api.sendAsync(model, linearModelRequest(train, test, features, target), size, key, key, key));
      return { ...done, modelBlobId: await extractFile(api, done.jobId, "model.joblib"), features, target };
    }
    default: throw new Error("Unsupported trainer");
  }
}

import type { KMeansJobSendRequestModel } from "@parallelmodel/sdk";
export async function clusterText(train: string, test: string, textColumn: string) {
  if (train === test) throw new Error("Use distinct text partitions");
  const req: KMeansJobSendRequestModel = { input: { train_blob_id: train, test_blob_id: test,
    classifier_type: "KMeans", classifier_params: { n_clusters: 2 }, text_column: textColumn,
    file_format: "csv", vectorizer_params: { ngram_range: [1, 1], min_df: 1, max_features: 100 },
    svd_components: 2, generate_graphs: false }, output: { name: name("cluster") } };
  const api = client.clusterClient;
  return finish(api, await api.sendAsync(model, req, size, key, key, key));
}
```

Training returns the manifest plus the extracted `model.joblib` where the selected algorithm produces one. Review the result before prediction. The SDK prediction client loads the joblib blob, not the original training archive. KMeans here takes text partitions and vectorizer settings; upload and split `documents.csv` separately, then inspect its manifest without assuming a classifier prediction output. Isotonic regression requires one ordered numeric feature; kernel ridge needs a continuous target. The local `split` factory is classification-specific, so use the regression example in lesson 05 and send `stratify: false` to the split endpoint (or clear the stratified split checkbox in the React workbench). 

```bash
curl -X POST http://localhost:3000/api/steps -H "Content-Type: application/json" -d '{"operation":"train","algorithm":"tree","train":"TRAIN-BLOB","test":"TEST-BLOB","features":["x1","x2"],"target":"target"}'
```
