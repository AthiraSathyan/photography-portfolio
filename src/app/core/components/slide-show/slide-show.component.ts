import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-slide-show',
  templateUrl: './slide-show.component.html',
  styleUrls: ['./slide-show.component.scss']
})
export class SlideShowComponent implements OnInit {
  @Input() images: string[] = [];
  @Input() duration: number = 5000; // time per image
  @Input() fade: number = 1000; // fade effect duration
  currentIndex = 0;

  constructor() { }

  ngOnInit(): void {
     setInterval(() => {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
    }, this.duration);
  }
  }


