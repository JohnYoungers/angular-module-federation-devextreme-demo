const { share } = require("@angular-architects/module-federation/webpack");

function createSharedMappings() {
  return share({
    "@angular/core": {
      singleton: true,
      strictVersion: true,
      requiredVersion: "^19.2.0",
    },
    "@angular/common": {
      singleton: true,
      strictVersion: true,
      requiredVersion: "^19.2.0",
    },
    "@angular/platform-browser": {
      singleton: true,
      strictVersion: true,
      requiredVersion: "^19.2.0",
    },
    "@angular/router": {
      singleton: true,
      strictVersion: true,
      requiredVersion: "^19.2.0",
    },
    "@angular/cdk": {
      singleton: true,
      strictVersion: true,
      requiredVersion: "^19.2.0",
    },
    rxjs: { singleton: true, strictVersion: true, requiredVersion: "^7.8.0" },

    "devextreme-angular/": {
      singleton: true,
      strictVersion: true,
      requiredVersion: "^24.2.10",
    },
    // "devextreme/": {
    //   singleton: true,
    //   strictVersion: true,
    //   requiredVersion: "^24.2.10",
    // },
  
  });
}

module.exports = { createSharedMappings };
