import type { ReactNode } from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import CodeBlock from '@theme/CodeBlock';
import styles from './styles.module.css';

type Sdk = {
  name: string;
  language: string;
  packageName: string;
  registry: string;
  packageUrl: string;
  githubUrl: string;
  route: string;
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
          <PackageLinks sdk={sdk} />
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
            <ol>
              <li>Install the SDK in your application.</li>
              <li>Configure your ParallelModel credentials securely on the server.</li>
              <li>Prepare a dataset by uploading data or generating a dataset.</li>
              <li>Run standalone machine learning operations or a pipeline.</li>
              <li>Retrieve execution results and use the trained model for predictions.</li>
            </ol>
            <PackageLinks sdk={sdk} />
            <p className={styles.otherSdk}>Using another language? <Link to={otherSdk.route}>Explore the {otherSdk.name}</Link>.</p>
          </div>
        </section>
      </main>
    </Layout>
  );
}
