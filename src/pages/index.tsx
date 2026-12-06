import type { ReactNode } from 'react';
import clsx from 'clsx';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import { SdkOverview } from '@site/src/components/SdkLanding';
import Heading from '@theme/Heading';

import styles from './index.module.css';

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();

  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>

        <p className="hero__subtitle">
          {siteConfig.tagline}
        </p>

        <p className={styles.heroDescription}>
          ParallelModel is a managed cloud-based machine learning platform
          that simplifies the end-to-end AI development lifecycle.
          Prepare datasets, build and train machine learning models,
          automate pipelines, and integrate predictions into your applications
          using REST APIs, .NET and TypeScript SDKs.
        </p>

      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();

  return (
    <Layout
      title="Documentation"
      description={`${siteConfig.title} documentation. Learn how to prepare data,
        build, train, deploy and integrate machine learning models using
        managed cloud infrastructure, REST APIs and SDKs.`}
    >
      <HomepageHeader />

      <main>
        <SdkOverview />
      </main>
    </Layout>
  );
}