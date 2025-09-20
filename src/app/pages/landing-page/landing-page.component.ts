import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-landing-page',
  templateUrl: './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss']
})
export class LandingPageComponent implements OnInit {
 images: string[] = [
    'assets/landingPages/landingPageImg.jpg',
    'assets/landingPages/Capture.JPG'
  ];

  currentIndex = 0;
  currentImage = this.images[0];
  isFading = false;
  constructor() { }

  ngOnInit(): void {
     setInterval(() => {
      this.fadeToNextImage();
    }, 6000); // c
      
  }
   fadeToNextImage() {
    this.isFading = true;

    setTimeout(() => {
      this.currentIndex = (this.currentIndex + 1) % this.images.length;
      this.currentImage = this.images[this.currentIndex];
      this.isFading = false;
    }, 1000); // match with CSS opacity transition
  }

}
