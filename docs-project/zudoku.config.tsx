import type { ZudokuConfig } from 'zudoku';

const config: ZudokuConfig = {
  basePath: '/my-api-docs',

  metadata: {
    title: 'E-commerce API',
    description: 'Документація Order & Payment API',
  },

  navigation: [
    {
      type: 'doc',
      file: 'index',
      path: '/',
      label: 'Home',
    },
    {
      type: 'category',
      label: 'Documentation',
      items: [
        {
          type: 'doc',
          file: 'installation',
          label: 'Installation',
        },
        {
          type: 'doc',
          file: 'authorization',
          label: 'Authorization',
        },
      ],
    },
    {
      type: 'link',
      to: '/api',
      label: 'API Reference',
    },
    {
      type: 'doc',
      file: 'about',
      label: 'About',
    },
  ],

  apis: {
    type: 'file',
    input: './openapi.yaml',
    path: '/api',
  },
};

export default config;
