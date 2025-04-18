import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgxUiLoaderModule } from 'ngx-ui-loader';

@Component({
    selector: 'app-root',
    standalone: true,
    imports: [RouterModule,NgxUiLoaderModule],
    template: `<router-outlet></router-outlet>
               <ngx-ui-loader></ngx-ui-loader>`
})
export class AppComponent {}
