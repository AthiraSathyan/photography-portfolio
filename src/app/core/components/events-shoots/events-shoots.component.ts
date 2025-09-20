import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-events-shoots',
  templateUrl: './events-shoots.component.html',
  styleUrls: ['./events-shoots.component.scss']
})
export class EventsShootsComponent 
{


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
      title: 'NIGHT',
      imgSrc: 'assets/works/five.JPG',
      route: 'night'
    },
    {
      title: 'TRAVELS',
      imgSrc: 'assets/works/three.JPG',
      route: 'travels'
    },
    {
      title: 'SASKATCHEWAN',
      imgSrc: 'assets/works/one.JPG',
      route: 'saskatchewan'
    },
    {
      title: 'NIGHT',
      imgSrc: 'assets/works/two.JPG',
      route: 'night'
    }
  ];

  navigate(path: string) {
    this.router.navigate([`/${path}`]);
  }

}
