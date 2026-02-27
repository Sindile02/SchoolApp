import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SchoolRegisterService } from '../../../core/services/api.services';

@Component({
  selector: 'app-school-register-form',
  template: `
    <div class="page-container">
      <div class="page-header">
        <a routerLink="/school-register" class="back-link">← Back to Register</a>
        <h2>{{ isEdit ? 'Edit Student Record' : 'Add New Student' }}</h2>
      </div>

      <div class="form-card">
        <form [formGroup]="form" (ngSubmit)="onSubmit()">

          <div class="form-section">
            <h3>Student Information</h3>
            <div class="form-row">
              <div class="form-group">
                <label>Student Name *</label>
                <input formControlName="studentName" placeholder="Full name" />
                <span class="err" *ngIf="f['studentName'].invalid && f['studentName'].touched">Required</span>
              </div>
              <div class="form-group">
                <label>Student Number *</label>
                <input formControlName="studentNumber" placeholder="e.g. STU-2024-001" [readonly]="isEdit" />
                <span class="err" *ngIf="f['studentNumber'].invalid && f['studentNumber'].touched">Required</span>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group">
                <label>Grade *</label>
                <select formControlName="grade">
                  <option value="">Select grade</option>
                  <option *ngFor="let g of grades" [value]="g">{{ g }}</option>
                </select>
                <span class="err" *ngIf="f['grade'].invalid && f['grade'].touched">Required</span>
              </div>
              <div class="form-group">
                <label>Section *</label>
                <input formControlName="section" placeholder="e.g. A, B, C" />
                <span class="err" *ngIf="f['section'].invalid && f['section'].touched">Required</span>
              </div>
              <div class="form-group">
                <label>Date of Birth *</label>
                <input type="date" formControlName="dateOfBirth" />
                <span class="err" *ngIf="f['dateOfBirth'].invalid && f['dateOfBirth'].touched">Required</span>
              </div>
            </div>
          </div>

          <div class="form-section">
            <h3>Guardian Information</h3>
            <div class="form-row">
              <div class="form-group">
                <label>Guardian Name *</label>
                <input formControlName="guardianName" placeholder="Guardian full name" />
                <span class="err" *ngIf="f['guardianName'].invalid && f['guardianName'].touched">Required</span>
              </div>
              <div class="form-group">
                <label>Guardian Contact *</label>
                <input formControlName="guardianContact" placeholder="Phone number" />
                <span class="err" *ngIf="f['guardianContact'].invalid && f['guardianContact'].touched">Required</span>
              </div>
            </div>
            <div class="form-group">
              <label>Address</label>
              <textarea formControlName="address" rows="2" placeholder="Home address"></textarea>
            </div>
          </div>

          <div class="form-section">
            <h3>Enrollment</h3>
            <div class="form-row">
              <div class="form-group">
                <label>Enrollment Date *</label>
                <input type="date" formControlName="enrollmentDate" />
              </div>
              <div class="form-group" *ngIf="isEdit">
                <label>Status</label>
                <select formControlName="isActive">
                  <option [value]="true">Active</option>
                  <option [value]="false">Inactive</option>
                </select>
              </div>
            </div>
          </div>

          <div class="error-banner" *ngIf="errorMsg">{{ errorMsg }}</div>
          <div class="success-banner" *ngIf="successMsg">{{ successMsg }}</div>

          <div class="form-actions">
            <a routerLink="/school-register" class="btn-secondary">Cancel</a>
            <button type="submit" class="btn-primary" [disabled]="loading || form.invalid">
              {{ loading ? 'Saving...' : (isEdit ? 'Update Student' : 'Add Student') }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .page-container { padding: 28px; max-width: 800px; margin: 0 auto; }
    .page-header { margin-bottom: 24px; }
    .back-link { color: #3949ab; text-decoration: none; font-size: 14px; display: block; margin-bottom: 8px; }
    .page-header h2 { color: #1a237e; margin: 0; }
    .form-card { background: white; border-radius: 12px; padding: 28px; box-shadow: 0 2px 8px rgba(0,0,0,0.08); }
    .form-section { margin-bottom: 24px; }
    .form-section h3 {
      color: #1a237e; font-size: 14px; font-weight: 700; text-transform: uppercase;
      letter-spacing: 0.5px; margin: 0 0 16px; padding-bottom: 8px;
      border-bottom: 2px solid #e8eaf6;
    }
    .form-row { display: flex; gap: 16px; flex-wrap: wrap; }
    .form-group { flex: 1; min-width: 180px; margin-bottom: 16px; display: flex; flex-direction: column; }
    .form-group label { font-size: 13px; font-weight: 500; color: #374151; margin-bottom: 5px; }
    .form-group input, .form-group select, .form-group textarea {
      padding: 9px 12px; border: 2px solid #e5e7eb; border-radius: 8px;
      font-size: 14px; outline: none; transition: border-color 0.2s; font-family: inherit;
    }
    .form-group input:focus, .form-group select:focus, .form-group textarea:focus { border-color: #3949ab; }
    .form-group input[readonly] { background: #f9fafb; color: #666; }
    .err { color: #ef4444; font-size: 12px; margin-top: 3px; }
    .error-banner { background: #fef2f2; border: 1px solid #fecaca; color: #dc2626; padding: 10px 14px; border-radius: 8px; margin-bottom: 16px; }
    .success-banner { background: #f0fdf4; border: 1px solid #bbf7d0; color: #166534; padding: 10px 14px; border-radius: 8px; margin-bottom: 16px; }
    .form-actions { display: flex; gap: 12px; justify-content: flex-end; padding-top: 16px; border-top: 1px solid #f3f4f6; }
    .btn-primary { background: #1a237e; color: white; border: none; padding: 10px 24px; border-radius: 8px; font-size: 14px; font-weight: 600; cursor: pointer; text-decoration: none; }
    .btn-primary:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn-secondary { background: #f3f4f6; color: #374151; border: 1px solid #e5e7eb; padding: 10px 24px; border-radius: 8px; font-size: 14px; cursor: pointer; text-decoration: none; display: inline-flex; align-items: center; }
  `]
})
export class SchoolRegisterFormComponent implements OnInit {
  form!: FormGroup;
  isEdit = false;
  loading = false;
  errorMsg = '';
  successMsg = '';
  editId = 0;

  grades = ['Grade 1','Grade 2','Grade 3','Grade 4','Grade 5','Grade 6',
            'Grade 7','Grade 8','Grade 9','Grade 10','Grade 11','Grade 12'];

  constructor(
    private fb: FormBuilder,
    private service: SchoolRegisterService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  get f() { return this.form.controls; }

  ngOnInit(): void {
    this.form = this.fb.group({
      studentName: ['', Validators.required],
      studentNumber: ['', Validators.required],
      grade: ['', Validators.required],
      section: ['', Validators.required],
      dateOfBirth: ['', Validators.required],
      guardianName: ['', Validators.required],
      guardianContact: ['', Validators.required],
      address: [''],
      enrollmentDate: [new Date().toISOString().split('T')[0]],
      isActive: [true]
    });

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.editId = +id;
      this.service.getById(this.editId).subscribe(res => {
        if (res.success) {
          const d = res.data;
          this.form.patchValue({
            ...d,
            dateOfBirth: d.dateOfBirth.split('T')[0],
            enrollmentDate: d.enrollmentDate.split('T')[0]
          });
        }
      });
    }
  }

  onSubmit(): void {
    if (this.form.invalid) return;
    this.loading = true;
    this.errorMsg = '';

    if (this.isEdit) {
      const { studentName, grade, section, dateOfBirth, guardianName, guardianContact, address, isActive } = this.form.value;
      this.service.update(this.editId, { studentName, grade, section, dateOfBirth, guardianName, guardianContact, address, isActive }).subscribe({
        next: (res) => {
          this.loading = false;
          if (res.success) {
            this.successMsg = 'Student updated successfully!';
            setTimeout(() => this.router.navigate(['/school-register']), 1500);
          } else {
            this.errorMsg = res.message;
          }
        },
        error: () => { this.loading = false; this.errorMsg = 'An error occurred.'; }
      });
    } else {
      this.service.create(this.form.value).subscribe({
        next: (res) => {
          this.loading = false;
          if (res.success) {
            this.successMsg = 'Student added successfully!';
            setTimeout(() => this.router.navigate(['/school-register']), 1500);
          } else {
            this.errorMsg = res.message;
          }
        },
        error: () => { this.loading = false; this.errorMsg = 'An error occurred.'; }
      });
    }
  }
}
