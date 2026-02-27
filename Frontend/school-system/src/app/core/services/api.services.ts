import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApiResponse, CreateUserRequest, SchoolRegisterDto, UpdateUserRequest, UserDto, CreateSchoolRegisterRequest, UpdateSchoolRegisterRequest } from '../models/models';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UserService {
  private url = `${environment.apiUrl}/users`;
  constructor(private http: HttpClient) {}

  getAll(): Observable<ApiResponse<UserDto[]>> {
    return this.http.get<ApiResponse<UserDto[]>>(this.url);
  }

  getById(id: number): Observable<ApiResponse<UserDto>> {
    return this.http.get<ApiResponse<UserDto>>(`${this.url}/${id}`);
  }

  create(request: CreateUserRequest): Observable<ApiResponse<UserDto>> {
    return this.http.post<ApiResponse<UserDto>>(this.url, request);
  }

  update(id: number, request: UpdateUserRequest): Observable<ApiResponse<UserDto>> {
    return this.http.put<ApiResponse<UserDto>>(`${this.url}/${id}`, request);
  }
}

@Injectable({ providedIn: 'root' })
export class SchoolRegisterService {
  private url = `${environment.apiUrl}/schoolregister`;
  constructor(private http: HttpClient) {}

  getAll(): Observable<ApiResponse<SchoolRegisterDto[]>> {
    return this.http.get<ApiResponse<SchoolRegisterDto[]>>(this.url);
  }

  getById(id: number): Observable<ApiResponse<SchoolRegisterDto>> {
    return this.http.get<ApiResponse<SchoolRegisterDto>>(`${this.url}/${id}`);
  }

  create(request: CreateSchoolRegisterRequest): Observable<ApiResponse<SchoolRegisterDto>> {
    return this.http.post<ApiResponse<SchoolRegisterDto>>(this.url, request);
  }

  update(id: number, request: UpdateSchoolRegisterRequest): Observable<ApiResponse<SchoolRegisterDto>> {
    return this.http.put<ApiResponse<SchoolRegisterDto>>(`${this.url}/${id}`, request);
  }
}
