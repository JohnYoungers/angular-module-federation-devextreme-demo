# Demo

## Project setup

```sh
npm generate app sample-host
ng generate app sample-remote-one
ng generate app sample-remote-two
# add 'namedChunks: true' to all 3 projects in angular.json to identify the generated js

ng add @angular-architects/module-federation@19 --project sample-host --port 4200 --type dynamic-host
ng add @angular-architects/module-federation@19 --project sample-remote-one --port 4201 --type remote
ng add @angular-architects/module-federation@19 --project sample-remote-two --port 4202 --type remote

# replace the content in main.ts for both remotes to create an export an 'AppModule', and update the webpack configs to reference this
# add remote routes to sample-host/src/app/app.routes.ts

npm i devextreme-angular@24.2.10 --save-exact
# add demo devextreme elements to both remote 1 and 2

# create a 'module-federation-setup.js` file at the root and update all 3 application's to reference the shared function
# adjust function for testing purposes
```

## Running the project

```sh
npm start -- sample-host
npm start -- sample-remote-one
npm start -- sample-remote-two

# navigate to http://localhost:4200

```

Navigating between the two routes should work as the code is currently.  Here are two ways to break that:

### Issue 1

In both `app.component.ts` files, comment the `DataSourceOptions` import and corresponding `dataSource` setup.  Uncomment the existing commented code utilizing `DataSource` directly.

Navigating to 'Remote One' should result in the javascript error `ERROR TypeError: this._scheduleLoadCallbacks is not a function`

### Issue 2

In `module-federation-setup.js`, uncomment the share for `devextreme/`: this will result in that content no longer being duplicated between the `devextreme-angular` chunks, but it results in new javascript errors: `ERROR TypeError: devextreme_core_config__WEBPACK_IMPORTED_MODULE_4__ is not a function`

### Bundle analysis

```
npm run build -- sample-remote-one --source-map=true --named-chunks=true
npx source-map-explorer ./dist/sample-remote-one/**/*.js --no-border-checks

npm run build -- sample-remote-two --source-map=true --named-chunks=true
npx source-map-explorer ./dist/sample-remote-two/**/*.js --no-border-checks
```