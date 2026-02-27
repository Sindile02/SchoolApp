import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  template: `
    <div class="login-page">
      <div class="login-card">
        <div class="login-header">
          <div class="login-icon">🏫</div>
          <h1>School System</h1>
          <p>Please sign in to continue</p>
        </div>

        <form [formGroup]="form" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Username</label>
            <input type="text" formControlName="username" placeholder="Enter username"
              [class.error]="form.get('username')?.invalid && form.get('username')?.touched" />
            <span class="error-msg" *ngIf="form.get('username')?.invalid && form.get('username')?.touched">
              Username is required
            </span>
          </div>

          <div class="form-group">
            <label>Password</label>
            <input [type]="showPassword ? 'text' : 'password'" formControlName="password"
              placeholder="Enter password"
              [class.error]="form.get('password')?.invalid && form.get('password')?.touched" />
            <button type="button" class="toggle-pw" (click)="showPassword = !showPassword">
              {{ showPassword ? '🙈' : '👁️' }}
            </button>
            <span class="error-msg" *ngIf="form.get('password')?.invalid && form.get('password')?.touched">
              Password is required
            </span>
          </div>

          <div class="error-banner" *ngIf="errorMsg">{{ errorMsg }}</div>

          <button type="submit" class="btn-login" [disabled]="loading || form.invalid">
            <span *ngIf="!loading">Sign In</span>
            <span *ngIf="loading">Signing in...</span>
          </button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .login-page {
      min-height: 100vh; display: flex; align-items: center; justify-content: center;
      background: linear-gradient(135deg, #1a237e 0%, #3949ab 50%, #5c6bc0 100%);
    }
    .login-card {
      background: white; border-radius: 16px; padding: 40px;
      width: 100%; max-width: 420px; box-shadow: 0 20px 60px rgba(0,0,0,0.3);
    }
    .login-header { text-align: center; margin-bottom: 32px; }
    .login-icon { font-size: 52px; margin-bottom: 12px; }
    .login-header h1 { color: #1a237e; margin: 0 0 8px; font-size: 26px; }
    .login-header p { color: #666; margin: 0; }
    .form-group { position: relative; margin-bottom: 20px; }
    .form-group label { display: block; margin-bottom: 6px; color: #374151; font-weight: 500; font-size: 14px; }
    .form-group input {
      width: 100%; padding: 10px 14px; border: 2px solid #e5e7eb; border-radius: 8px;
      font-size: 15px; box-sizing: border-box; transition: border-color 0.2s; outline: none;
    }
    .form-group input:focus { border-color: #3949ab; }
    .form-group input.error { border-color: #ef4444; }
    .toggle-pw {
      position: absolute; right: 10px; top: 32px; background: none;
      border: none; cursor: pointer; font-size: 16px; padding: 4px;
    }
    .error-msg { color: #ef4444; font-size: 12px; margin-top: 4px; }
    .error-banner {
      background: #fef2f2; border: 1px solid #fecaca; color: #dc2626;
      padding: 10px 14px; border-radius: 8px; margin-bottom: 16px; font-size: 14px;
    }
    .btn-login {
      width: 100%; padding: 12px; background: #1a237e; color: white;
      border: none; border-radius: 8px; font-size: 16px; font-weight: 600;
      cursor: pointer; transition: background 0.2s;
    }
    .btn-login:hover:not(:disabled) { background: #283593; }
    .btn-login:disabled { opacity: 0.6; cursor: not-allowed; }
    .demo-credentials {
      margin-top: 24px; padding: 16px; background: #f8fafc;
      border-radius: 8px; font-size: 13px; color: #555;
    }
    .demo-credentials p { margin: 0 0 10px; font-size: 13px; }
    .cred-row { display: flex; align-items: center; gap: 8px; margin-bottom: 6px; }
    .badge {
      padding: 2px 8px; border-radius: 10px; font-size: 11px;
      font-weight: 600; min-width: 70px; text-align: center;
    }
    .badge.su { background: #fef3c7; color: #92400e; }
    .badge.admin { background: #d1fae5; color: #065f46; }
    .badge.teacher { background: #ede9fe; color: #4c1d95; }
  `]
})
export class LoginComponent {
  form: FormGroup;
  loading = false;
  errorMsg = '';
  showPassword = false;

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {
    this.form = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
    if (this.authService.isLoggedIn()) {
      this.router.navigate(['/dashboard']);
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.errorMsg = '';
    this.authService.login(this.form.value).subscribe({
      next: (res) => {
        this.loading = false;
        if (res.success) {
          this.router.navigate(['/dashboard']);
        } else {
          this.errorMsg = res.message;
        }
      },
      error: () => {
        this.loading = false;
        this.errorMsg = 'Invalid username or password.';
      }
    });
  }
}
