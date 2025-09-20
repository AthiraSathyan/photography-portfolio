import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { PageRoutingModule } from './page-routing.module';
import { CoreModule } from '../core/core.module';
import { WorksPageComponent } from './works-page/works-page.component';


@NgModule({
  declarations: [
    LandingPageComponent,
    WorksPageComponent
  ],
  imports: [
    CommonModule,
    PageRoutingModule,
    CoreModule
  ]
})
export class PagesModule { }
