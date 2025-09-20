import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { WorksPageComponent } from './works-page/works-page.component';
import { WorksComponent } from '../core/components/works/works.component';
import { AboutComponent } from '../core/components/about/about.component';
import { EventsShootsComponent } from '../core/components/events-shoots/events-shoots.component';
import { ContactComponent } from '../core/components/contact/contact.component';
import { PrintsComponent } from '../core/components/prints/prints.component';

const routes: Routes = [
  {
    path: '', component: LandingPageComponent
  },
  {
     path: 'works', 
     component: WorksPageComponent,
     children: [
      {
        path: '',
        component: WorksComponent
      },
        {path: 'about', component: AboutComponent},
  {path: 'events', component : EventsShootsComponent},
  {path: 'contact', component: ContactComponent},
  {path: 'prints', component: PrintsComponent}
     ]
  },


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PageRoutingModule { }
