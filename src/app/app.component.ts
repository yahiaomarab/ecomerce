import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-root',
  template:  `
  <app-header *ngIf="showHeader"></app-header>
  <div class="container-fluid">
    <router-outlet></router-outlet>
  </div>
`,
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  showHeader: boolean = true;
  title: any;

  constructor(private router: Router) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.showHeader = !['/login', '/signUp'].includes(event.url);
      }
    });
  }
}