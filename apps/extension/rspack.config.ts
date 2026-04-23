import path from 'node:path';

import { rspack } from '@rspack/core';
import type { Configuration } from '@rspack/core';

const config: Configuration = {
  context: __dirname,
  entry: {
    'background/service-worker': './src/background/service-worker.ts',
    'content/google-meet': './src/content/google-meet.ts',
    'content/teams': './src/content/teams.ts',
    'ui/options/main': './src/ui/options/main.tsx',
    'ui/popup/main': './src/ui/popup/main.tsx',
    'ui/sidepanel/main': './src/ui/sidepanel/main.tsx',
  },
  resolve: {
    alias: {
      '@meeting-notes/shared': path.resolve(__dirname, '../../packages/shared/src'),
    },
    extensions: ['.ts', '.tsx', '.js'],
  },
  module: {
    rules: [
      {
        test: /\.[jt]sx?$/,
        exclude: /node_modules/,
        loader: 'builtin:swc-loader',
        options: {
          jsc: {
            parser: {
              syntax: 'typescript',
              tsx: true,
            },
            transform: {
              react: {
                runtime: 'automatic',
              },
            },
          },
        },
      },
      {
        test: /\.css$/,
        use: ['style-loader', 'css-loader'],
      },
    ],
  },
  output: {
    clean: true,
    filename: '[name].js',
    path: path.resolve(__dirname, 'dist'),
  },
  plugins: [
    new rspack.CopyRspackPlugin({
      patterns: [
        {
          from: path.resolve(__dirname, 'public/manifest.json'),
          to: 'manifest.json',
        },
        {
          from: path.resolve(__dirname, 'public/icons'),
          to: 'icons',
          noErrorOnMissing: true,
        },
      ],
    }),
    new rspack.HtmlRspackPlugin({
      filename: 'ui/popup/index.html',
      template: path.resolve(__dirname, 'src/ui/popup/index.html'),
      chunks: ['ui/popup/main'],
    }),
    new rspack.HtmlRspackPlugin({
      filename: 'ui/sidepanel/index.html',
      template: path.resolve(__dirname, 'src/ui/sidepanel/index.html'),
      chunks: ['ui/sidepanel/main'],
    }),
    new rspack.HtmlRspackPlugin({
      filename: 'ui/options/index.html',
      template: path.resolve(__dirname, 'src/ui/options/index.html'),
      chunks: ['ui/options/main'],
    }),
  ],
};

export default config;

