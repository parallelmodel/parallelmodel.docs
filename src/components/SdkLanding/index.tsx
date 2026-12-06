import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import CodeBlock from '@theme/CodeBlock';
import styles from './styles.module.css';

type TutorialGroup = {
  title: string;
  links: { title: string; to: string }[];
};

type Sdk = {
  name: string;
  language: string;
  packageName: string;
  registry: string;
  packageUrl: string;
  githubUrl: string;
  route: string;
  gettingStarted: string;
  examples: string;
  apiReference: string;
  tutorials: TutorialGroup[];
  exampleGroups: { title: string; to: string }[];
  description: string;
  install: string;
  applications: string;
};

export const typeScriptSdk: Sdk = {
  name: 'TypeScript SDK',
  language: 'TS',
  packageName: '@parallelmodel/sdk',
  registry: 'npm',
  packageUrl: 'https://www.npmjs.com/package/@parallelmodel/sdk',
  githubUrl: 'https://github.com/parallelmodel/parallelmodel-typescript',
  route: '/sdk/typescript',
  gettingStarted: '/examples/typescript/getting-started',
  examples: '/examples/typescript',
  apiReference: '/docs/sdk/typescript',
  tutorials: [
    {
      title: "Standalone tutorials",
      links: [
        { title: "Set up React and the server SDK", to: "/docs/tutorial-basics/setup" },
        { title: "Submit, poll, inspect and extract jobs", to: "/docs/tutorial-basics/job-lifecycle" },
        { title: "Upload and inspect a CSV blob", to: "/docs/tutorial-basics/blob-upload" },
        { title: "Generate a dataset using a standalone job", to: "/docs/tutorial-basics/dataset-generation" },
        { title: "Split data with model selection", to: "/docs/tutorial-basics/model-selection" },
        { title: "SimpleImputer: impute", to: "/docs/tutorial-basics/impute" },
        { title: "StandardScaler: preprocessing", to: "/docs/tutorial-basics/preprocessing" },
        { title: "CountVectorizer: feature extraction", to: "/docs/tutorial-basics/feature-extraction" },
        { title: "PCA: decomposition", to: "/docs/tutorial-basics/decomposition" },
        { title: "GaussianRandomProjection: random projection", to: "/docs/tutorial-basics/random-projection" },
        { title: "SelectKBest: feature selection", to: "/docs/tutorial-basics/feature-selection" },
        { title: "Machine learning algorithms and model training", to: "/docs/tutorial-basics/training" },
        { title: "Predict using an existing trained model", to: "/docs/tutorial-basics/prediction" },
        { title: "Build the standalone HTTP API", to: "/docs/tutorial-basics/endpoint" },
        { title: "Build the React TypeScript standalone interface", to: "/docs/tutorial-basics/react-workbench" },
      ],
    },
    {
      title: "Pipeline tutorials",
      links: [
        { title: "Build a pipeline with generated or uploaded datasets", to: "/docs/tutorial-extras/pipeline" },
        { title: "Compose imputation, preprocessing and training", to: "/docs/tutorial-extras/diagnostic" },
        { title: "Expose the pipeline as an HTTP endpoint", to: "/docs/tutorial-extras/endpoint" },
        { title: "Build the React TypeScript pipeline interface", to: "/docs/tutorial-extras/react" },
        { title: "Validation, job failures and production considerations", to: "/docs/tutorial-extras/checkpoints" },
      ],
    },
  ],
  exampleGroups: [
  ],
  description: 'Integrate ParallelModel machine learning workflows into TypeScript and JavaScript applications.',
  install: 'npm install @parallelmodel/sdk',
  applications: 'Node.js services, TypeScript backends and web applications with a secure server-side integration.',
};

export const dotNetSdk: Sdk = {
  name: '.NET SDK',
  language: '.NET',
  packageName: 'ParallelModel.Sdk',
  registry: 'NuGet',
  packageUrl: 'https://www.nuget.org/packages/ParallelModel.Sdk/',
  githubUrl: 'https://github.com/parallelmodel/ParallelModel.DotNet',
  route: '/sdk/dotnet',
  gettingStarted: '/examples/dotnet/getting-started',
  examples: '/examples/dotnet',
  apiReference: '/docs/sdk/dotnet',
  tutorials: [
    {
      title: "Standalone tutorials",
      links: [
        { title: ".NET setup and authentication", to: "/docs/tutorial-basics/dotnet/setup" },
        { title: "Submit, monitor, retrieve and extract", to: "/docs/tutorial-basics/dotnet/job-lifecycle" },
        { title: "Upload and download a CSV", to: "/docs/tutorial-basics/dotnet/blob-upload" },
        { title: "Generate a classification dataset", to: "/docs/tutorial-basics/dotnet/dataset-generation" },
        { title: "TrainTestSplit: model selection", to: "/docs/tutorial-basics/dotnet/model-selection" },
        { title: "SimpleImputer: impute", to: "/docs/tutorial-basics/dotnet/impute" },
        { title: "StandardScaler: preprocessing", to: "/docs/tutorial-basics/dotnet/preprocessing" },
        { title: "CountVectorizer: feature extraction", to: "/docs/tutorial-basics/dotnet/feature-extraction" },
        { title: "PCA: decomposition", to: "/docs/tutorial-basics/dotnet/decomposition" },
        { title: "GaussianRandomProjection: random projection", to: "/docs/tutorial-basics/dotnet/random-projection" },
        { title: "SelectKBest: feature selection", to: "/docs/tutorial-basics/dotnet/feature-selection" },
        { title: "Train machine learning algorithms", to: "/docs/tutorial-basics/dotnet/training" },
        { title: "Predict with the extracted model", to: "/docs/tutorial-basics/dotnet/prediction" },
        { title: "Console application for standalone operations", to: "/docs/tutorial-basics/dotnet/console" },
        { title: "ASP.NET Core standalone HTTP endpoints", to: "/docs/tutorial-basics/dotnet/endpoint" },
        { title: "React interface backed by ASP.NET Core", to: "/docs/tutorial-basics/dotnet/react" },
      ],
    },
    {
      title: "Pipeline tutorials",
      links: [
        { title: "Configure and run a training pipeline", to: "/docs/tutorial-extras/dotnet/pipeline" },
        { title: "Diagnostic transformations and training", to: "/docs/tutorial-extras/dotnet/diagnostic" },
        { title: "Pipeline console scenarios", to: "/docs/tutorial-extras/dotnet/console" },
        { title: "ASP.NET Core pipeline endpoints", to: "/docs/tutorial-extras/dotnet/endpoint" },
        { title: "Validation, troubleshooting and deployment", to: "/docs/tutorial-extras/dotnet/checkpoints" },
      ],
    },
  ],
  exampleGroups: [
    { title: "Standalone examples", to: "/examples/dotnet/standalone" },
    { title: "Pipeline examples", to: "/examples/dotnet/pipeline" },
  ],
  description: 'Integrate ParallelModel machine learning workflows into C# and .NET applications.',
  install: 'dotnet add package ParallelModel.Sdk',
  applications: 'C# console applications, ASP.NET Core APIs, background services and server-side applications.',
};

const sdkList = [typeScriptSdk, dotNetSdk];

const capabilities = [
  { title: 'Datasets and storage', text: 'Upload data, generate datasets and manage data artifacts.' },
  { title: 'Data preparation', text: 'Prepare data with imputation, preprocessing, feature extraction, feature selection and dimensionality reduction.' },
  { title: 'Machine learning', text: 'Train models for classification, regression, clustering and other supported learning tasks.' },
  { title: 'Automated pipelines', text: 'Connect data preparation and model training steps into reusable workflows.' },
  { title: 'Job monitoring', text: 'Track execution status, inspect logs and retrieve results and artifacts.' },
  { title: 'Predictions', text: 'Use trained models to generate predictions from your application.' },
];

function LearningLinks({ sdk }: { sdk: Sdk }): ReactNode {
  return (
    <div className={styles.actions}>
      <Link className="button button--primary" to={sdk.gettingStarted}>
        Getting started
      </Link>
      <Link className="button button--secondary" to={sdk.examples}>
        Example list
      </Link>
      <Link className="button button--secondary" to={sdk.apiReference}>
        API reference
      </Link>
    </div>
  );
}

function PackageLinks({ sdk }: { sdk: Sdk }): ReactNode {
  return (
    <div className={styles.actions}>
      <Link className="button button--primary" href={sdk.packageUrl}>
        View on {sdk.registry}
      </Link>
      <Link className="button button--secondary" href={sdk.githubUrl}>
        GitHub repository
      </Link>
    </div>
  );
}

export function SdkOverview(): ReactNode {
  return (
    <section className={styles.section} aria-labelledby="sdk-heading">
      <div className="container">
        <div className={styles.sectionHeading}>
          <Heading as="h2" id="sdk-heading">Official ParallelModel SDKs</Heading>
          <p>Choose your development environment and integrate machine learning into your applications.</p>
        </div>
        <div className={styles.sdkGrid}>
          {sdkList.map((sdk) => (
            <article className={styles.panel} key={sdk.name}>
              <div className={styles.language}>{sdk.language}</div>
              <Heading as="h3">{sdk.name}</Heading>
              <p>{sdk.description}</p>
              <CodeBlock language="bash">{sdk.install}</CodeBlock>
              <div className={styles.actions}>
                <Link className="button button--primary" to={sdk.route}>Explore SDK</Link>
                <Link href={sdk.packageUrl}>{sdk.registry}</Link>
                <Link href={sdk.githubUrl}>GitHub</Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function SdkLanding({ sdk }: { sdk: Sdk }): ReactNode {
  const otherSdk = sdk === typeScriptSdk ? dotNetSdk : typeScriptSdk;
  return (
    <Layout title={sdk.name} description={sdk.description}>
      <header className={styles.hero}>
        <div className="container">
          <Link className={styles.backLink} to="/">ParallelModel Documentation</Link>
          <div className={styles.language}>{sdk.language}</div>
          <Heading as="h1" className={styles.heroTitle}>ParallelModel {sdk.name}</Heading>
          <p className={styles.lead}>{sdk.description}</p>
          <p><code>{sdk.packageName}</code></p>
          <LearningLinks sdk={sdk} />
          <div className="margin-top--md">
            <PackageLinks sdk={sdk} />
          </div>
        </div>
      </header>
      <main>
        <section className={styles.section}>
          <div className="container">
            <div className={styles.sdkGrid}>
              <article className={styles.panel}>
                <Heading as="h2">Installation</Heading>
                <p>Install the SDK in your project using {sdk.registry}.</p>
                <CodeBlock language="bash">{sdk.install}</CodeBlock>
                <p>Visit the <Link href={sdk.packageUrl}>package page</Link> for available versions and package requirements.</p>
              </article>
              <article className={styles.panel}>
                <Heading as="h2">Application integration</Heading>
                <p>{sdk.applications}</p>
                <p>Keep client secrets and encryption keys on a trusted backend. Do not embed private credentials in browser code or commit them to source control.</p>
              </article>
            </div>
          </div>
        </section>
        <section className={styles.section}>
          <div className="container">
            <Heading as="h2">What you can build</Heading>
            <div className={styles.capabilityGrid}>
              {capabilities.map((item) => (
                <article key={item.title} className={styles.panel}>
                  <Heading as="h3">{item.title}</Heading>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className={styles.section}>
          <div className="container">
            <Heading as="h2">Getting started</Heading>
            <p>Start with installation and configuration, then follow the tutorials or explore recorded SDK examples.</p>
            <LearningLinks sdk={sdk} />
            <div className={`${styles.sdkGrid} margin-top--lg`}>
              {sdk.tutorials.map((group) => (
                <article className={styles.panel} key={group.title}>
                  <Heading as="h3">{group.title}</Heading>
                  <ol>
                    {group.links.map((item) => (
                      <li key={item.to}><Link to={item.to}>{item.title}</Link></li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
            <article className={`${styles.panel} margin-top--lg`}>
              <Heading as="h3">SDK example list</Heading>
              <p>Browse recorded integration scenarios, example code and execution results for the {sdk.name}.</p>
              <ul>
                <li><Link to={sdk.gettingStarted}>Getting started with the examples</Link></li>
                <li><Link to={sdk.examples}>Browse all {sdk.name} examples</Link></li>
                {sdk.exampleGroups.map((item) => (
                  <li key={item.to}><Link to={item.to}>{item.title}</Link></li>
                ))}
                <li><Link to={sdk.apiReference}>Full SDK API reference</Link></li>
              </ul>
            </article>
            <p className={styles.otherSdk}>Using another language? <Link to={otherSdk.route}>Explore the {otherSdk.name}</Link>.</p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
