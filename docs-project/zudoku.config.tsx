import type { ZudokuConfig } from 'zudoku';

const config: ZudokuConfig = {
  basePath: '/my-api-docs/',

  metadata: {
    title: 'E-commerce API',
    description: 'Документація Order & Payment API',
  },

  navigation: [
    {
      type: 'doc',
      file: 'home',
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
          path: '/installation',
          label: 'Installation',
        },
        {
          type: 'doc',
          file: 'authorization',
          path: '/authorization',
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
      path: '/about',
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
