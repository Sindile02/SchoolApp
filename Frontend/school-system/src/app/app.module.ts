import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { LoginComponent } from './features/auth/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { SchoolRegisterListComponent } from './features/school-register/list/list.component';
import { SchoolRegisterFormComponent } from './features/school-register/form/form.component';
import { UsersListComponent } from './features/users/list/list.component';
import { UserFormComponent } from './features/users/form/form.component';
import { NavbarComponent } from './shared/components/navbar/navbar.component';

import { JwtInterceptor } from './core/interceptors/jwt.interceptor';
import { AuthGuard } from './core/guards/auth.guard';
import { ROLES } from './core/models/models';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard', component: DashboardComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'school-register', component: SchoolRegisterListComponent,
    canActivate: [AuthGuard]
  },
  {
    path: 'school-register/new', component: SchoolRegisterFormComponent,
    canActivate: [AuthGuard], data: { roles: [ROLES.ADMIN, ROLES.SUPER_USER] }
  },
  {
    path: 'school-register/edit/:id', component: SchoolRegisterFormComponent,
    canActivate: [AuthGuard], data: { roles: [ROLES.ADMIN, ROLES.SUPER_USER] }
  },
  {
    path: 'users', component: UsersListComponent,
    canActivate: [AuthGuard], data: { roles: [ROLES.SUPER_USER] }
  },
  {
    path: 'users/new', component: UserFormComponent,
    canActivate: [AuthGuard], data: { roles: [ROLES.SUPER_USER] }
  },
  {
    path: 'users/edit/:id', component: UserFormComponent,
    canActivate: [AuthGuard], data: { roles: [ROLES.SUPER_USER] }
  },
  { path: '**', redirectTo: 'dashboard' }
];

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    DashboardComponent,
    SchoolRegisterListComponent,
    SchoolRegisterFormComponent,
    UsersListComponent,
    UserFormComponent,
    NavbarComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    RouterModule.forRoot(routes)
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule {}
