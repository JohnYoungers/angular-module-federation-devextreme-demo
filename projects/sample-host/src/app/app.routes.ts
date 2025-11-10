import { loadRemoteModule } from '@angular-architects/module-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: 'sample-remote-one',
        loadChildren: () => loadRemoteModule({
            type: 'manifest',
            remoteName: 'sampleRemoteOne',
            exposedModule: './Module',
        }).then((m) => m.AppModule),
    },
    {
        path: 'sample-remote-two',
        loadChildren: () => loadRemoteModule({
            type: 'manifest',
            remoteName: 'sampleRemoteTwo',
            exposedModule: './Module',
        }).then((m) => m.AppModule),
    },
];
