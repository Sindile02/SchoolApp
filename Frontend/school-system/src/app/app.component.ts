import { Component } from '@angular/core';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  template: `
    <app-navbar *ngIf="authService.isLoggedIn()"></app-navbar>
    <div [class]="authService.isLoggedIn() ? 'main-content' : ''">
      <router-outlet></router-outlet>
    </div>
  `
})
export class AppComponent {
  constructor(public authService: AuthService) {}
}
