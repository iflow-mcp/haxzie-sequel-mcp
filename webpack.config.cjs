const path = require('path');

module.exports = {
  mode: 'development',
  entry: './bin/index.ts',
  target: 'node',
  output: {
    path: path.resolve(__dirname, 'dist'),
    filename: 'index.cjs',
    libraryTarget: 'commonjs2',
  },
  resolve: {
    extensions: ['.ts', '.js'],
    alias: {
      '@/bin': path.resolve(__dirname, 'bin'),
      '@/commands': path.resolve(__dirname, 'commands'),
      '@/prompts': path.resolve(__dirname, 'prompts'),
      '@/utils': path.resolve(__dirname, 'utils'),
      '@/types': path.resolve(__dirname, 'types'),
      '@': path.resolve(__dirname),
      'database': path.resolve(__dirname, 'database'),
      'client': path.resolve(__dirname, 'client'),
      'utils': path.resolve(__dirname, 'utils'),
    },
  },
  module: {
    rules: [
      {
        test: /\.ts$/,
        use: 'ts-loader',
        exclude: /node_modules/,
      },
    ],
  },
  externals: {
    '@modelcontextprotocol/sdk': 'commonjs @modelcontextprotocol/sdk',
    '@clickhouse/client': 'commonjs @clickhouse/client',
    'mysql2': 'commonjs mysql2',
    'postgres': 'commonjs postgres',
  },
  optimization: {
    minimize: false,
  },
};