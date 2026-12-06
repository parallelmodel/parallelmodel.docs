import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'ParallelModel',
  tagline: 'Build, Train and Deploy AI/ML Models',
  favicon: 'img/favicon.ico',

  // future: {
  //   v4: true,
  // },

  markdown: {
    format: 'detect',
  },

  url: 'https://docs.parallelmodel.io',
  baseUrl: '/',

  organizationName: 'parallelmodel',
  projectName: 'parallelmodel.docs',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  plugins: [
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'examples',
        path: 'examples',
        routeBasePath: 'examples',
        sidebarPath: './sidebarsExamples.ts',
      },
    ],
    [
      'docusaurus-plugin-typedoc',
      {
        entryPoints: [
          '../parallelmodel-typescript/parallelmodel.sdk/src/index.ts',
        ],

        tsconfig:
          '../parallelmodel-typescript/parallelmodel.sdk/tsconfig.json',

        out: 'docs/sdk/typescript',

        name: 'ParallelModel TypeScript SDK',

        readme: 'none',
        entryFileName: 'index.md',

        excludePrivate: true,
        excludeProtected: true,
        excludeInternal: true,
        excludeExternals: true,

        hideBreadcrumbs: true,
        hidePageHeader: false,

        sidebar: {
          autoConfiguration: false,
        },
      },
    ],
  ],

  presets: [
    [
      'classic',
      {
        docs: {
          path: 'docs',
          routeBasePath: 'docs',
          sidebarPath: './sidebars.ts',
        },

        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/docusaurus-social-card.jpg',

    colorMode: {
      respectPrefersColorScheme: true,
    },

    navbar: {
      title: 'ParallelModel',

      logo: {
        alt: 'ParallelModel Logo',
        src: 'img/ParallelModel-Logo.svg',
      },
      items: [
        {
          type: 'dropdown',
          label: 'SDKs',
          position: 'left',
          items: [
            {
              label: 'TypeScript SDK',
              to: '/sdk/typescript',
            },
            {
              label: '.NET SDK',
              to: '/sdk/dotnet',
            },
          ],
        },
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Documentation',
        },
        {
          type: 'docSidebar',
          sidebarId: 'examplesSidebar',
          docsPluginId: 'examples',
          position: 'left',
          label: 'Examples',
        },
        {
          href: 'https://github.com/parallelmodel',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    footer: {
      style: 'dark',

      links: [
        {
          title: 'Documentation',

          items: [
            {
              label: 'Getting Started',
              to: '/docs/intro',
            },
            {
              label: '.NET SDK',
              to: '/sdk/dotnet',
            },
            {
              label: 'TypeScript SDK',
              to: '/sdk/typescript',
            },
          ],
        },

        {
          title: 'Resources',

          items: [
            {
              label: 'ParallelModel',
              href: 'https://parallelmodel.io',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/parallelmodel',
            },
            {
              label: 'LinkedIn',
              href: 'https://www.linkedin.com/company/parallelmodel',
            },
          ],
        },
      ],

      copyright:
        `Copyright © ${new Date().getFullYear()} ParallelModel. Built with Docusaurus.`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: [
        'csharp',
        'python',
        'java',
      ],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
