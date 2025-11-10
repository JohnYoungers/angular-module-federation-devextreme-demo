const { withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');
const { createSharedMappings } = require('../../module-federation-setup');

module.exports = withModuleFederationPlugin({

  name: 'sample-remote-two',

  exposes: {
    './Module': './projects/sample-remote-two/src/main.ts',
  },

  shared: createSharedMappings(),

});
