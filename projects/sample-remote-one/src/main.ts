import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { RouterModule } from "@angular/router";
import { AppComponent } from "./app/app.component";

@NgModule({
    imports: [
        CommonModule,
        RouterModule.forChild([
            { path: '', component: AppComponent, pathMatch: 'full' },
        ]),
    ],
})
export class AppModule { }