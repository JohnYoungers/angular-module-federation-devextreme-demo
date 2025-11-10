const { withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');
const { createSharedMappings } = require('../../module-federation-setup');

module.exports = withModuleFederationPlugin({

  name: 'sample-remote-one',

  exposes: {
    './Module': './projects/sample-remote-one/src/main.ts',
  },

  shared: createSharedMappings(),

});
