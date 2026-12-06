import type {ReactNode} from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  Svg: React.ComponentType<React.ComponentProps<'svg'>>;
  description: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Prepare Your Data',
    Svg: require('@site/static/img/parallelmodel_data_preparation.svg').default,
    description: (
      <>
        Upload, generate and manage datasets with ParallelModel.
        Simplify data preparation using imputation, preprocessing,
        feature extraction, feature selection and dimensionality
        reduction.
      </>
    ),
  },
  {
    title: 'Build and Train AI Models',
    Svg: require('@site/static/img/parallelmodel_model_training.svg').default,
    description: (
      <>
        Build scalable machine learning pipelines with support for
        classification, regression, clustering, neural networks
        and ensemble learning using managed cloud computing
        resources.
      </>
    ),
  },
  {
    title: 'Deploy and Integrate',
    Svg: require('@site/static/img/parallelmodel_model_deployment.svg').default,
    description: (
      <>
        Integrate trained machine learning models into your
        applications using REST APIs, C# and TypeScript SDKs.
        Execute predictions, manage model artifacts and automate
        machine learning workflows.
      </>
    ),
  },
];

function Feature({title, Svg, description}: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
