import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/services/auth.service';
import { SchoolRegisterService, UserService } from '../../core/services/api.services';
import { ROLES } from '../../core/models/models';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="dashboard">
      <div class="page-header">
        <h1>Welcome, {{ user?.fullName }}!</h1>
        <p>You are logged in as <strong>{{ user?.role }}</strong></p>
      </div>

      <div class="stats-grid">
        <div class="stat-card blue">
          <div class="stat-icon">👥</div>
          <div class="stat-info">
            <div class="stat-value">{{ studentCount }}</div>
            <div class="stat-label">Total Students</div>
          </div>
        </div>
        <div class="stat-card green" *ngIf="isSuperUser">
          <div class="stat-icon">🔑</div>
          <div class="stat-info">
            <div class="stat-value">{{ userCount }}</div>
            <div class="stat-label">System Users</div>
          </div>
        </div>
        <div class="stat-card purple">
          <div class="stat-icon">🎓</div>
          <div class="stat-info">
            <div class="stat-value">{{ activeStudentCount }}</div>
            <div class="stat-label">Active Students</div>
          </div>
        </div>
      </div>

      <div class="permissions-card">
        <h3>Your Permissions</h3>
        <div class="perm-grid">
          <div class="perm-section">
            <h4>📋 School Register</h4>
            <div class="perm-item" [class.allowed]="true">✅ View records</div>
            <div class="perm-item" [class.allowed]="canAddStudent">
              {{ canAddStudent ? '✅' : '❌' }} Add students
            </div>
            <div class="perm-item" [class.allowed]="canEditStudent">
              {{ canEditStudent ? '✅' : '❌' }} Update records
            </div>
          </div>
          <div class="perm-section">
            <h4>👤 User Management</h4>
            <div class="perm-item" [class.allowed]="isSuperUser">
              {{ isSuperUser ? '✅' : '❌' }} View users
            </div>
            <div class="perm-item" [class.allowed]="isSuperUser">
              {{ isSuperUser ? '✅' : '❌' }} Create logins
            </div>
            <div class="perm-item" [class.allowed]="isSuperUser">
              {{ isSuperUser ? '✅' : '❌' }} Edit users
            </div>
          </div>
        </div>
      </div>

      <div class="quick-actions">
        <h3>Quick Actions</h3>
        <div class="action-buttons">
          <a routerLink="/school-register" class="action-btn">
            <span>📋</span> View School Register
          </a>
          <a *ngIf="canAddStudent" routerLink="/school-register/new" class="action-btn primary">
            <span>➕</span> Add Student
          </a>
          <a *ngIf="isSuperUser" routerLink="/users" class="action-btn">
            <span>👥</span> Manage Users
          </a>
          <a *ngIf="isSuperUser" routerLink="/users/new" class="action-btn primary">
            <span>➕</span> Create User
          </a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard { padding: 28px; max-width: 1100px; margin: 0 auto; }
    .page-header { margin-bottom: 28px; }
    .page-header h1 { color: #1a237e; margin: 0 0 6px; font-size: 26px; }
    .page-header p { color: #666; margin: 0; }
    .stats-grid { display: flex; gap: 20px; margin-bottom: 28px; flex-wrap: wrap; }
    .stat-card {
      flex: 1; min-width: 180px; border-radius: 12px; padding: 24px;
      display: flex; align-items: center; gap: 16px; color: white;
    }
    .stat-card.blue { background: linear-gradient(135deg, #1a237e, #3949ab); }
    .stat-card.green { background: linear-gradient(135deg, #065f46, #059669); }
    .stat-card.purple { background: linear-gradient(135deg, #4c1d95, #7c3aed); }
    .stat-icon { font-size: 36px; }
    .stat-value { font-size: 32px; font-weight: 700; line-height: 1; }
    .stat-label { font-size: 13px; opacity: 0.85; margin-top: 4px; }
    .permissions-card, .quick-actions {
      background: white; border-radius: 12px; padding: 24px; margin-bottom: 20px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08);
    }
    .permissions-card h3, .quick-actions h3 {
      color: #1a237e; margin: 0 0 16px; font-size: 16px;
      padding-bottom: 10px; border-bottom: 2px solid #e8eaf6;
    }
    .perm-grid { display: flex; gap: 40px; flex-wrap: wrap; }
    .perm-section h4 { color: #374151; margin: 0 0 12px; font-size: 14px; }
    .perm-item { font-size: 14px; color: #555; padding: 4px 0; }
    .action-buttons { display: flex; gap: 12px; flex-wrap: wrap; }
    .action-btn {
      display: flex; align-items: center; gap: 8px; padding: 10px 20px;
      background: #f3f4f6; border: 1px solid #e5e7eb; border-radius: 8px;
      text-decoration: none; color: #374151; font-size: 14px; font-weight: 500;
      transition: all 0.2s;
    }
    .action-btn:hover { background: #e8eaf6; border-color: #3949ab; color: #1a237e; }
    .action-btn.primary { background: #1a237e; color: white; border-color: #1a237e; }
    .action-btn.primary:hover { background: #283593; }
  `]
})
export class DashboardComponent implements OnInit {
  studentCount = 0;
  activeStudentCount = 0;
  userCount = 0;
  ROLES = ROLES;

  constructor(
    public authService: AuthService,
    private schoolService: SchoolRegisterService,
    private userService: UserService
  ) {}

  get user() { return this.authService.getCurrentUser(); }
  get isSuperUser() { return this.authService.hasRole(ROLES.SUPER_USER); }
  get canAddStudent() { return this.authService.hasRole(ROLES.ADMIN, ROLES.SUPER_USER); }
  get canEditStudent() { return this.authService.hasRole(ROLES.ADMIN, ROLES.SUPER_USER); }

  ngOnInit(): void {
    this.schoolService.getAll().subscribe(res => {
      if (res.success) {
        this.studentCount = res.data.length;
        this.activeStudentCount = res.data.filter(s => s.isActive).length;
      }
    });
    if (this.isSuperUser) {
      this.userService.getAll().subscribe(res => {
        if (res.success) this.userCount = res.data.length;
      });
    }
  }
}
