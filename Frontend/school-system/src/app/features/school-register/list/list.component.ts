import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../core/services/auth.service';
import { SchoolRegisterService } from '../../../core/services/api.services';
import { SchoolRegisterDto, ROLES } from '../../../core/models/models';

@Component({
  selector: 'app-school-register-list',
  template: `
    <div class="page-container">
      <div class="page-header">
        <div>
          <h2>School Register</h2>
          <p>{{ records.length }} students enrolled</p>
        </div>
        <a *ngIf="canAdd" routerLink="/school-register/new" class="btn-primary">
          ➕ Add Student
        </a>
      </div>

      <div class="search-bar">
        <input [(ngModel)]="searchTerm" placeholder="🔍 Search by name, number or grade..." />
      </div>

      <div class="table-card" *ngIf="!loading; else loadingTpl">
        <table *ngIf="filteredRecords.length > 0; else emptyTpl">
          <thead>
            <tr>
              <th>#</th>
              <th>Student Name</th>
              <th>Student No.</th>
              <th>Grade</th>
              <th>Section</th>
              <th>Guardian</th>
              <th>Contact</th>
              <th>Status</th>
              <th *ngIf="canEdit">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let r of filteredRecords; let i = index">
              <td>{{ i + 1 }}</td>
              <td><strong>{{ r.studentName }}</strong></td>
              <td><code>{{ r.studentNumber }}</code></td>
              <td>{{ r.grade }}</td>
              <td>{{ r.section }}</td>
              <td>{{ r.guardianName }}</td>
              <td>{{ r.guardianContact }}</td>
              <td>
                <span class="status-badge" [class.active]="r.isActive" [class.inactive]="!r.isActive">
                  {{ r.isActive ? 'Active' : 'Inactive' }}
                </span>
              </td>
              <td *ngIf="canEdit">
                <a [routerLink]="['/school-register/edit', r.id]" class="btn-edit">Edit</a>
              </td>
            </tr>
          </tbody>
        </table>
        <ng-template #emptyTpl>
          <div class="empty-state">
            <div style="font-size: 48px">📋</div>
            <p>No students found</p>
            <a *ngIf="canAdd" routerLink="/school-register/new" class="btn-primary">Add First Student</a>
          </div>
        </ng-template>
      </div>

      <ng-template #loadingTpl>
        <div class="loading">Loading records...</div>
      </ng-template>
    </div>
  `,
  styles: [`
    .page-container { padding: 28px; max-width: 1200px; margin: 0 auto; }
    .page-header {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 20px;
    }
    .page-header h2 { color: #1a237e; margin: 0 0 4px; }
    .page-header p { color: #666; margin: 0; font-size: 14px; }
    .search-bar { margin-bottom: 16px; }
    .search-bar input {
      width: 100%; max-width: 400px; padding: 10px 14px;
      border: 2px solid #e5e7eb; border-radius: 8px; font-size: 14px; outline: none;
      box-sizing: border-box;
    }
    .search-bar input:focus { border-color: #3949ab; }
    .table-card {
      background: white; border-radius: 12px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.08); overflow: hidden;
    }
    table { width: 100%; border-collapse: collapse; }
    thead { background: #1a237e; color: white; }
    th { padding: 12px 16px; text-align: left; font-size: 13px; font-weight: 600; }
    td { padding: 12px 16px; font-size: 14px; border-bottom: 1px solid #f3f4f6; color: #374151; }
    tr:hover td { background: #f8f9ff; }
    code { background: #f3f4f6; padding: 2px 6px; border-radius: 4px; font-size: 12px; }
    .status-badge {
      padding: 3px 10px; border-radius: 12px; font-size: 12px; font-weight: 600;
    }
    .status-badge.active { background: #d1fae5; color: #065f46; }
    .status-badge.inactive { background: #fee2e2; color: #991b1b; }
    .btn-primary {
      background: #1a237e; color: white; border: none; padding: 10px 20px;
      border-radius: 8px; cursor: pointer; text-decoration: none; font-size: 14px;
      font-weight: 500; display: inline-block;
    }
    .btn-edit {
      background: #e8eaf6; color: #1a237e; border: none; padding: 5px 12px;
      border-radius: 6px; cursor: pointer; text-decoration: none; font-size: 13px;
      font-weight: 500;
    }
    .btn-edit:hover { background: #c5cae9; }
    .empty-state { text-align: center; padding: 60px 20px; color: #666; }
    .loading { text-align: center; padding: 40px; color: #666; }
  `]
})
export class SchoolRegisterListComponent implements OnInit {
  records: SchoolRegisterDto[] = [];
  loading = true;
  searchTerm = '';

  constructor(
    public authService: AuthService,
    private service: SchoolRegisterService
  ) {}

  get canAdd() { return this.authService.hasRole(ROLES.ADMIN, ROLES.SUPER_USER); }
  get canEdit() { return this.authService.hasRole(ROLES.ADMIN, ROLES.SUPER_USER); }

  get filteredRecords(): SchoolRegisterDto[] {
    if (!this.searchTerm) return this.records;
    const term = this.searchTerm.toLowerCase();
    return this.records.filter(r =>
      r.studentName.toLowerCase().includes(term) ||
      r.studentNumber.toLowerCase().includes(term) ||
      r.grade.toLowerCase().includes(term)
    );
  }

  ngOnInit(): void {
    this.service.getAll().subscribe(res => {
      this.loading = false;
      if (res.success) this.records = res.data;
    });
  }
}
