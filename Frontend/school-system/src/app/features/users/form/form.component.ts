import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserService } from '../../../core/services/api.services';
import { ROLES } from '../../../core/models/models';

@Component({
  selector: 'app-user-form',
  template: `
    <div class="page-container">
      <div class="page-header">
        <a routerLink="/users" class="back-link">← Back to Users</a>
        <h2>{{ isEdit ? 'Edit User' : 'Create New User' }}</h2>
      </div>

      <div class="form-card">
        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="form-row">
            <div class="form-group">
              <label>Full Name *</label>
              <input formControlName="fullName" placeholder="Full name" />
              <span class="err" *ngIf="f['fullName'].invalid && f['fullName'].touched">Required</span>
            </div>
            <div class="form-group">
              <label>Username *</label>
              <input formControlName="username" placeholder="Login username" [readonly]="isEdit" />
              <span class="err" *ngIf="f['username'].invalid && f['username'].touched">Required</span>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>Email *</label>
              <input type="email" formControlName="email" placeholder="email@school.com" />
              <span class="err" *ngIf="f['email'].invalid && f['email'].touched">Valid email required</span>
            </div>
            <div class="form-group">
              <label>Role *</label>
              <select formControlName="role">
                <option value="">Select role</option>
                <option [value]="ROLES.SUPER_USER">Super User</option>
                <option [value]="ROLES.ADMIN">Admin</option>
                <option [value]="ROLES.TEACHER">Teacher</option>
              </select>
              <span class="err" *ngIf="f['role'].invalid && f['role'].touched">Required</span>
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>{{ isEdit ? 'New Password (leave blank to keep)' : 'Password *' }}</label>
              <input [type]="showPw ? 'text' : 'password'" formControlName="password"
                placeholder="{{ isEdit ? 'Enter new password to change' : 'Min 6 characters' }}" />
              <button type="button" class="toggle-pw" (click)="showPw = !showPw">{{ showPw ? '🙈' : '👁️' }}</button>
              <span class="err" *ngIf="f['password'].invalid && f['password'].touched">Required (min 6 chars)</span>
            </div>
            <div class="form-group" *ngIf="isEdit">
              <label>Status</label>
              <select formControlName="isActive">
                <option [value]="true">Active</option>
                <option [value]="false">Inactive</option>
              </select>
            </div>
          </div>

          <div class="role-info" *ngIf="selectedRole">
            <strong>{{ selectedRole }} Permissions:</strong>
            <span *ngIf="selectedRole === ROLES.SUPER_USER">Full access - create/edit users, view all, add/edit school records</span>
            <span *ngIf="selectedRole === ROLES.ADMIN">View logins (read-only), add and update school register records</span>
            <span *ngIf="selectedRole === ROLES.TEACHER">View school register only (read-only access)</span>
          </div>

          <div class="error-banner" *ngIf="errorMsg">{{ errorMsg }}</div>
          <div class="success-banner" *ngIf="successMsg">{{ successMsg }}</div>

          <div class="form-actions">
            <a routerLink="/users" class="btn-secondary">Cancel</a>
            <button type="submit" class="btn-primary" [disabled]="loading || form.invalid">
              {{ loading ? 'Saving...' : (isEdit ? 'Update User' : 'Create User') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 28px; max-width: 700px; margin: 0 auto; }
    .page-header { margin-bottom: 24px; }
    .back-link { color: #3949ab; text-decoration: none; font-size: 14px; display: block; margin-bottom: 8px; }
    .page-header h2 { color: #1a237e; margin: 0; }
    .form-card { background: white; border-radius: 12px; padding: 28px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    .form-row { display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 4px; }
    .form-group { flex: 1; min-width: 200px; margin-bottom: 16px; position: relative; }
    .form-group label { display: block; font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 5px; }
    .form-group input, .form-group select {
      width: 100%; padding: 9px 12px; border: 2px solid #e5e7eb; border-radius: 8px;
      font-size: 14px; outline: none; transition: border-color 0.2s; box-sizing: border-box;
    }
    .form-group input:focus, .form-group select:focus { border-color: #3949ab; }
    .form-group input[readonly] { background: #f9fafb; color: #666; }
    .toggle-pw { position: absolute; right: 8px; top: 29px; background: none; border: none; cursor: pointer; font-size: 14px; }
    .err { color: #ef4444; font-size: 12px; margin-top: 3px; display: block; }
    .role-info {
      background: #f0f4ff; border: 1px solid #c7d2fe; border-radius: 8px;
      padding: 12px 16px; margin-bottom: 20px; font-size: 14px; color: #374151;
    }
    .role-info strong { margin-right: 8px; color: #1a237e; }
    .error-banner { background: #fef2f2; border: 1px solid #fecaca; color: #dc2626; padding: 10px 14px; border-radius: 8px; margin-bottom: 16px; }
    .success-banner { background: #f0fdf4; border: 1px solid #bbf7d0; color: #166534; padding: 10px 14px; border-radius: 8px; margin-bottom: 16px; }
    .form-actions { display: flex; gap: 12px; justify-content: flex-end; padding-top: 16px; border-top: 1px solid #f3f4f6; }
    .btn-primary { background: #1a237e; color: white; border: none; padding: 10px 24px; border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer; }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-secondary { background: #f3f4f6; color: #374151; border: 1px solid #e5e7eb; padding: 10px 24px; border-radius: 8px; font-size: 14px; cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; }
  `]
})
export class UserFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  loading = false;
  errorMsg = '';
  successMsg = '';
  editId = 0;
  showPw = false;
  ROLES = ROLES;

  constructor(
    private fb: FormBuilder,
    private service: UserService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  get f() { return this.form.controls; }
  get selectedRole() { return this.form.get('role')?.value; }

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    this.isEdit = !!id;
    if (id) this.editId = +id;

    this.form = this.fb.group({
      fullName: ['', Validators.required],
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required],
      password: ['', this.isEdit ? [] : [Validators.required, Validators.minLength(6)]],
      isActive: [true]
    });

    if (this.isEdit) {
      this.service.getById(this.editId).subscribe(res => {
        if (res.success) this.form.patchValue(res.data);
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.errorMsg = '';

    if (this.isEdit) {
      const { email, fullName, role, isActive, password } = this.form.value;
      this.service.update(this.editId, { email, fullName, role, isActive, password: password || undefined }).subscribe({
        next: res => {
          this.loading = false;
          if (res.success) {
            this.successMsg = 'User updated!';
            setTimeout(() => this.router.navigate(['/users']), 1500);
          } else this.errorMsg = res.message;
        },
        error: () => { this.loading = false; this.errorMsg = 'An error occurred.'; }
      });
    } else {
      const { username, password, email, fullName, role } = this.form.value;
      this.service.create({ username, password, email, fullName, role }).subscribe({
        next: res => {
          this.loading = false;
          if (res.success) {
            this.successMsg = 'User created!';
            setTimeout(() => this.router.navigate(['/users']), 1500);
          } else this.errorMsg = res.message;
        },
        error: () => { this.loading = false; this.errorMsg = 'An error occurred.'; }
      });
    }
  }
}
