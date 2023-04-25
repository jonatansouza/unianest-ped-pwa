import { AfterContentInit, Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements AfterContentInit{
  fadeOut = false;
  fadeOutText = false;
  constructor() {}

  ngAfterContentInit(): void {
    this.fadeOut = true;
    setTimeout(() => {
      this.fadeOutText = true;
      setTimeout(() => {
        console.log('Navigate')
      }, 1000)
    }, 1000);
  }
}
