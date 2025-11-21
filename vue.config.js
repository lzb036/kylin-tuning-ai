const { defineConfig } = require('@vue/cli-service');

module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    proxy: {
      '/api': {
        target: 'http://www.ubeepic.com:8186',
        changeOrigin: true
      },
    }
  }
});
