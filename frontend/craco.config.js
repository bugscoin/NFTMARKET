const WebpackObfuscator = require('webpack-obfuscator');
const TerserPlugin = require('terser-webpack-plugin');
const path = require('path');

module.exports = {
  webpack: {
    configure: (webpackConfig, { env, paths }) => {
      // Disable source-map-loader for node_modules to avoid warnings
      webpackConfig.module.rules.forEach(rule => {
        if (rule.oneOf) {
          rule.oneOf.forEach(oneOf => {
            if (oneOf.use && oneOf.use.find && oneOf.use.find(use => use.loader && use.loader.includes('source-map-loader'))) {
              oneOf.exclude = /node_modules/;
            }
          });
        }
      });
      
      // Alternative approach: completely disable source-map-loader for specific packages
      webpackConfig.ignoreWarnings = [
        /Failed to parse source map/,
      ];
      // Add cache busting for production builds
      if (env === 'production') {
        // Generate unique build hash
        const buildHash = Date.now().toString(36);
        
        // Configure output with contenthash for better caching
        webpackConfig.output = {
          ...webpackConfig.output,
          filename: `static/js/[name].[contenthash:8].${buildHash}.js`,
          chunkFilename: `static/js/[name].[contenthash:8].${buildHash}.chunk.js`,
        };

        // Configure CSS output with contenthash
        const MiniCssExtractPlugin = webpackConfig.plugins.find(
          plugin => plugin.constructor.name === 'MiniCssExtractPlugin'
        );
        if (MiniCssExtractPlugin) {
          MiniCssExtractPlugin.options.filename = `static/css/[name].[contenthash:8].${buildHash}.css`;
          MiniCssExtractPlugin.options.chunkFilename = `static/css/[name].[contenthash:8].${buildHash}.chunk.css`;
        }

        // 이미지 파일은 캐시 버스팅 제외 (이미지는 변경이 거의 없으므로)
        // 이미지는 기본 webpack 해시만 사용하여 중복 방지
        // JS/CSS 파일만 캐시 버스팅 적용
      }
      // Only apply obfuscation in production mode
      if (env === 'production') {
        // Add the obfuscator plugin with minimal settings for better compatibility
        webpackConfig.plugins.push(
          new WebpackObfuscator({
            rotateStringArray: false,
            shuffleStringArray: false,
            stringArray: false,
            stringArrayThreshold: 0,
            compact: true,
            controlFlowFlattening: false,
            deadCodeInjection: false,
            debugProtection: false,
            disableConsoleOutput: false,
            identifierNamesGenerator: 'mangled',
            log: false,
            numbersToExpressions: false,
            renameGlobals: false,
            selfDefending: false,
            simplify: true,
            splitStrings: false,
            unicodeEscapeSequence: false,
            // NFT 마켓플레이스 프로젝트에 맞게 조정된 제외 목록
            exclude: [
              '**/node_modules/**',
              // 라이브러리 제외
              '**/connectkit*',
              '**/@rainbow-me/rainbowkit*',
              '**/wagmi*',
              '**/viem*',
              '**/ethers*',
              '**/walletconnect*',
              '**/@tanstack/react-query*',
              '**/react*',
              '**/react-dom*',
              '**/styled-components*',
              // 지갑 관련 컴포넌트 제외 - 프로젝트에 맞게 수정
              '**/src/components/RainbowKitButton*',
              '**/src/components/WalletButton*',
              '**/src/components/WalletSelector*',
              '**/src/context/BlockchainContext*',
              '**/src/context/LanguageContext*',
              '**/src/App*',
              // 불필요한 난독화로 성능 이슈 발생하는 파일들 제외
              '**/src/utils/walletProviders*',
              '**/src/utils/walletConnectUtils*',
              '**/src/utils/ipfs*',
              '**/src/config/wagmi*'
            ]
          })
        );

        // Configure splitChunks for better caching
        webpackConfig.optimization.splitChunks = {
          chunks: 'all',
          cacheGroups: {
            default: {
              minChunks: 2,
              priority: -20,
              reuseExistingChunk: true,
            },
            vendors: {
              test: /[\\/]node_modules[\\/]/,
              priority: -10,
              name: 'vendors',
            },
            common: {
              minChunks: 2,
              priority: -5,
              reuseExistingChunk: true,
            },
          },
        };

        // Add runtime chunk for better long-term caching
        webpackConfig.optimization.runtimeChunk = 'single';

        // Enhance the existing minimizer (Terser) 
        webpackConfig.optimization.minimizer = webpackConfig.optimization.minimizer.map(minimizer => {
          if (minimizer instanceof TerserPlugin || minimizer.constructor.name === 'TerserPlugin') {
            return new TerserPlugin({
              terserOptions: {
                compress: {
                  drop_console: true,
                  drop_debugger: true,
                  pure_funcs: ['console.log', 'console.info', 'console.debug']
                },
                mangle: {
                  safari10: true,
                },
                output: {
                  comments: false,
                },
              },
              extractComments: false,
            });
          }
          return minimizer;
        });
      }
      return webpackConfig;
    },
  },
};