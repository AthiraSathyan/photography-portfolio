import { Component, HostListener, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import Swiper from 'swiper';

@Component({
  selector: 'app-works',
  templateUrl: './works.component.html',
  styleUrls: ['./works.component.scss']
})
export class WorksComponent {
  constructor(private router: Router) {}
  cards = [
    {
      title: 'SASKATCHEWAN',
      imgSrc: 'assets/works/one.JPG',
      route: 'saskatchewan'
    },
    {
      title: 'NIGHT',
      imgSrc: 'assets/works/two.JPG',
      route: 'night'
    },
    {
      title: 'TRAVELS',
      imgSrc: 'assets/works/three.JPG',
      route: 'travels'
    },
    {
      title: 'SASKATCHEWAN',
      imgSrc: 'assets/works/four.JPG',
      route: 'saskatchewan'
    },
    {
      title: 'SASKATCHEWAN',
      imgSrc: 'assets/works/four.JPG',
      route: 'saskatchewan'
    }
  ];

  navigate(path: string) {
    this.router.navigate([`/${path}`]);
  }


}
