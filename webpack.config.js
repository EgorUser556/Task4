require('dotenv').config();
const path = require('path');
const { DefinePlugin } = require('webpack');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');
const CssMinimizerPlugin = require('css-minimizer-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = (_, { mode }) => {
  const isProd = mode === 'production';
  return {
    entry: './src/index.jsx',
    output: {
      path: path.resolve(__dirname, 'dist'),
      filename: isProd ? 'js/[name].[8].js' : 'js/[name].js',
      chunkFilename: isProd ? 'js/[name].[8].chunk.js' : 'js/[name].chunk.js',
      publicPath: '/',
      clean: true,
    },
    resolve: {
      extensions: ['.js', '.jsx'],
    },
    module: {
      rules: [
        {
          test: /\.jsx?$/,
          exclude: /node_modules/,
          use: {
            loader: 'babel-loader',
            options: {
              presets: [
                '@babel/preset-env',
                [
                  '@babel/preset-react',
                  { runtime: 'automatic', development: !isProd },
                ],
              ],
              cacheDirectory: true,
            },
          },
        },
        {
          test: /\.css$/,
          use: [
            isProd ? MiniCssExtractPlugin.loader : 'style-loader',
            {
              loader: 'css-loader',
              options: {
                modules: {
                  auto: true,
                  namedExport: false,
                  exportLocalsConvention: 'as-is',
                  localIdentName: isProd
                    ? '[hash:base64:6]'
                    : '[name]__[local]--[hash:base64:4]',
                },
              },
            },
          ],
        },
        {
          test: /\.(png|jpe?g|gif|svg|webp|avif|ico)$/i,
          type: 'asset',
          generator: { filename: 'assets/[name].[8][ext]' },
        },
        {
          test: /\.(woff2?|ttf|eot)$/i,
          type: 'asset/resource',
          generator: { filename: 'fonts/[name].[8][ext]' },
        },
      ],
    },
    plugins: [
      new DefinePlugin({
        'process.env.API_URL': JSON.stringify(process.env.API_URL),
      }),
      new HtmlWebpackPlugin({
        template: './src/index.html',
        minify: isProd,
      }),
      new CopyPlugin({
        patterns: [{ from: 'public', noErrorOnMissing: true }],
      }),
      ...(isProd
        ? [new MiniCssExtractPlugin({ filename: 'css/[name].[8].css' })]
        : []),
    ],
    optimization: {
      minimizer: ['...', new CssMinimizerPlugin()],
      splitChunks: { chunks: 'all' },
      runtimeChunk: 'single',
    },
    devServer: {
      port: 3000,
      hot: true,
      open: true,
      historyApiFallback: true,
    },
    devtool: isProd ? false : 'source-map',
    performance: {
      hints: isProd ? 'warning' : false,
    },
  };
};
