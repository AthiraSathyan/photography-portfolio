import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SideBarComponent } from './components/side-bar/side-bar.component';
import { SlideShowComponent } from './components/slide-show/slide-show.component';
import { WorksComponent } from './components/works/works.component';
import { PrintsComponent } from './components/prints/prints.component';
import { EventsShootsComponent } from './components/events-shoots/events-shoots.component';
import { ContactComponent } from './components/contact/contact.component';
import { ReactiveFormsModule } from '@angular/forms';
import { AboutComponent } from './components/about/about.component';
import {
  SwiperModule
} from 'swiper/angular'
import SwiperCore ,{ Pagination,EffectCoverflow,Navigation, Autoplay }from 'swiper/core'
SwiperCore.use([EffectCoverflow,Pagination,Navigation,Autoplay])


@NgModule({
  declarations: [
    SideBarComponent,
    SlideShowComponent,
    WorksComponent,
    PrintsComponent,
    EventsShootsComponent,
    ContactComponent,
    AboutComponent
  ],
  imports: [
    CommonModule,
    SwiperModule,
    ReactiveFormsModule
  ],
  exports: [
    SideBarComponent,
    SlideShowComponent
  ]
})
export class CoreModule { }
