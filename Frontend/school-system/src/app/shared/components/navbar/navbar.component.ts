import { Component } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { ROLES } from '../../../core/models/models';

@Component({
  selector: 'app-navbar',
  template: `
    <nav class="navbar">
      <div class="navbar-brand">
        <span class="brand-icon">🏫</span>
        <span class="brand-text">School System</span>
      </div>
      <div class="navbar-menu">
        <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
        <a routerLink="/school-register" routerLinkActive="active">School Register</a>
        <a *ngIf="isSuperUser" routerLink="/users" routerLinkActive="active">Manage Users</a>
      </div>
      <div class="navbar-user">
        <span class="role-badge" [class]="'role-' + role.toLowerCase()">{{ role }}</span>
        <span class="user-name">{{ user?.fullName }}</span>
        <button class="btn-logout" (click)="logout()">Logout</button>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      display: flex; align-items: center; justify-content: space-between;
      padding: 0 24px; height: 60px; background: #1a237e; color: white;
      box-shadow: 0 2px 8px rgba(0,0,0,0.3); position: sticky; top: 0; z-index: 100;
    }
    .navbar-brand { display: flex; align-items: center; gap: 10px; }
    .brand-icon { font-size: 24px; }
    .brand-text { font-size: 18px; font-weight: 700; letter-spacing: 0.5px; }
    .navbar-menu { display: flex; gap: 8px; }
    .navbar-menu a {
      color: rgba(255,255,255,0.8); text-decoration: none; padding: 8px 16px;
      border-radius: 6px; transition: all 0.2s; font-size: 14px;
    }
    .navbar-menu a:hover, .navbar-menu a.active {
      background: rgba(255,255,255,0.15); color: white;
    }
    .navbar-user { display: flex; align-items: center; gap: 12px; }
    .user-name { font-size: 14px; color: rgba(255,255,255,0.9); }
    .role-badge {
      padding: 3px 10px; border-radius: 12px; font-size: 11px;
      font-weight: 600; text-transform: uppercase; letter-spacing: 0.5px;
    }
    .role-superuser { background: #f59e0b; color: #1a237e; }
    .role-admin { background: #10b981; color: white; }
    .role-teacher { background: #6366f1; color: white; }
    .btn-logout {
      background: rgba(255,255,255,0.15); color: white; border: 1px solid rgba(255,255,255,0.3);
      padding: 6px 14px; border-radius: 6px; cursor: pointer; font-size: 13px; transition: all 0.2s;
    }
    .btn-logout:hover { background: rgba(255,100,100,0.4); }
  `]
})
export class NavbarComponent {
  ROLES = ROLES;
  constructor(public authService: AuthService) {}
  get user() { return this.authService.getCurrentUser(); }
  get role() { return this.authService.getRole(); }
  get isSuperUser() { return this.authService.hasRole(ROLES.SUPER_USER); }
  logout() { this.authService.logout(); }
}
