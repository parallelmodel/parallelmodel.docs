---
title: "01 · Set up React and the server SDK"
sidebar_position: 1
---

Build a local machine-learning workbench: a React TypeScript interface for operating the SDK one stage at a time, and an HTTP API that can be called without a browser. Both use a Next.js App Router project so credentials stay in a Node.js server environment. The SDK uses OAuth client credentials; never use it with a client secret in a browser component or `NEXT_PUBLIC_*` variable.

## Install and configure

Use Node.js 22.13 or newer. Create a new project with the App Router, TypeScript and no `src/` directory. If prompted, keep the default import alias. You need an existing ParallelModel model with the appropriate operation permissions.

```bash
npx create-next-app@16 pm-workbench --ts --app --no-src-dir --use-npm --yes
cd pm-workbench
npm install @parallelmodel/sdk@1.0.0
npm ls @parallelmodel/sdk
node --input-type=module -e "import { ParallelModelClient } from '@parallelmodel/sdk'; console.log(typeof ParallelModelClient)"
```

Package: [npm](https://www.npmjs.com/package/@parallelmodel/sdk) · Source: [GitHub](https://github.com/parallelmodel/parallelmodel-typescript).

Create `.env.local` (never commit it):

```dotenv
PARALLELMODEL_REGION=uk1
PARALLELMODEL_CLIENT_ID=your-client-id
PARALLELMODEL_CLIENT_SECRET=your-client-secret
PARALLELMODEL_MODEL_ID=your-model-uuid
PARALLELMODEL_COMPUTE_SIZE=cpu.0p5c.1gi
PARALLELMODEL_ENCRYPTION_KEY_1=your-base64-encoded-32-byte-key
```

Generate a key locally once using `node -e "console.log(require('node:crypto').randomBytes(32).toString('base64'))"`. Persist it securely for the lifetime of the artifacts. The tutorial uses one key for clarity; distinct keys may be used for each artifact in production. Do not reuse an unrelated key for an existing blob.

## Architecture

```text
React page -> same-origin HTTP route -> server-side SDK
                                      -> auth / blob / remote jobs / predict
API consumer (curl or service) -------> same HTTP route
```

The model ID identifies the owning workspace resource; the trained model blob ID identifies an extracted estimator; a job ID identifies an asynchronous remote computation. They are not interchangeable.

## Shared SDK configuration and request factories

Create `lib/shared.ts`:

```ts
import {
  ParallelModelClient, type TrainTestSplitJobSendRequestModel,
  type DecisionTreeClassifierJobSendRequestModel
} from "@parallelmodel/sdk";

function required(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name} in .env.local`);
  return value;
}

export const client = new ParallelModelClient({
  region: required("PARALLELMODEL_REGION"),
  clientId: required("PARALLELMODEL_CLIENT_ID"),
  clientSecret: required("PARALLELMODEL_CLIENT_SECRET"),
  timeout: 300_000, autoRefreshToken: true, retryOnUnauthorized: true
});
export const model = required("PARALLELMODEL_MODEL_ID");
export const size = required("PARALLELMODEL_COMPUTE_SIZE");
export const key = required("PARALLELMODEL_ENCRYPTION_KEY_1");
if (Buffer.from(key, "base64").length !== 32) throw new Error("Expected a 32-byte encryption key");
export const generator = {
  package_type: "scikit-learn", algorithm_type: "make_classification",
  algorithm_params: { n_samples: 200, n_features: 2, n_informative: 2,
    n_redundant: 0, n_classes: 2, n_clusters_per_class: 1, random_state: 42 }
};

export function split(blob: string, features: readonly string[], target: string,
                      name: string, stratify = true): TrainTestSplitJobSendRequestModel {
  const options = { test_size: 0.2, random_state: 42, shuffle: true, stratify };
  return {
    input: { input_blob_id: blob, file_format: "csv", feature_columns: [...features],
      target_column: target, algorithm_type: "train_test_split",
      algorithm_params: options, evaluation: options, generate_graphs: false },
    output: { name }
  };
}

export function tree(train: string, test: string, features: readonly string[],
                     target: string, name: string): DecisionTreeClassifierJobSendRequestModel {
  return {
    input: { train_blob_id: train, test_blob_id: test, file_format: "csv",
      feature_columns: [...features], target_column: target,
      classifier_type: "DecisionTreeClassifier",
      classifier_params: { criterion: "gini", splitter: "best", random_state: 42 },
      tree_artifacts: { plot_max_depth: 4, text_max_depth: 4, dot_max_depth: null,
        precision: 3, filled: true, rounded: true, node_ids: true,
        proportion: false, fontsize: 8 } },
    output: { name }
  };
}
```

The generator creates a small binary classification problem. The split factory preserves feature order and label, and the tree factory trains on two separate blobs. A timeout is an HTTP request limit, not a guarantee that remote compute finishes by then.

This is a trusted, single-user local example. Do not expose it publicly: add authentication, per-user model/blob authorization, quotas, rate limits, durable run tracking and request limits before deploying. Keep the SDK imports out of `"use client"` modules.
