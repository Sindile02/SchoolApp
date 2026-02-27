export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  username: string;
  fullName: string;
  role: string;
  userId: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface UserDto {
  id: number;
  username: string;
  email: string;
  fullName: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

export interface CreateUserRequest {
  username: string;
  password: string;
  email: string;
  fullName: string;
  role: string;
}

export interface UpdateUserRequest {
  email: string;
  fullName: string;
  role: string;
  isActive: boolean;
  password?: string;
}

export interface SchoolRegisterDto {
  id: number;
  studentName: string;
  studentNumber: string;
  grade: string;
  section: string;
  dateOfBirth: string;
  guardianName: string;
  guardianContact: string;
  address: string;
  isActive: boolean;
  enrollmentDate: string;
  createdAt: string;
}

export interface CreateSchoolRegisterRequest {
  studentName: string;
  studentNumber: string;
  grade: string;
  section: string;
  dateOfBirth: string;
  guardianName: string;
  guardianContact: string;
  address: string;
  enrollmentDate: string;
}

export interface UpdateSchoolRegisterRequest {
  studentName: string;
  grade: string;
  section: string;
  dateOfBirth: string;
  guardianName: string;
  guardianContact: string;
  address: string;
  isActive: boolean;
}

export const ROLES = {
  SUPER_USER: 'SuperUser',
  ADMIN: 'Admin',
  TEACHER: 'Teacher'
};
