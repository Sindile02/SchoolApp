# 🏫 School System — Role-Based Access Control

A full-stack school management system built with **C# .NET 8 Clean Architecture API** + **Angular 15** with **JWT authentication** and **SQL Server**.

---

## 📐 Architecture Overview

```
SchoolSystem/
├── Backend/
│   ├── SchoolSystem.Domain/          # Entities, Enums (no dependencies)
│   ├── SchoolSystem.Application/     # DTOs, Interfaces (depends on Domain)
│   ├── SchoolSystem.Infrastructure/  # EF Core, Services, JWT (depends on Application)
│   └── SchoolSystem.API/             # Controllers, Program.cs (depends on all)
└── Frontend/
    └── school-system/                # Angular 15 SPA
        └── src/app/
            ├── core/                 # Auth, Guards, Interceptors, Models, Services
            ├── features/             # Auth, Dashboard, School Register, Users
            └── shared/               # Navbar component
```

---

## 🔐 Role Permissions Matrix

| Feature              | SuperUser | Admin | Teacher |
|---------------------|-----------|-------|---------|
| **Login**            | ✅        | ✅    | ✅      |
| **School Register - View** | ✅  | ✅    | ✅      |
| **School Register - Add**  | ✅  | ✅    | ❌      |
| **School Register - Edit** | ✅  | ✅    | ❌      |
| **User Logins - View**     | ✅  | ❌    | ❌      |
| **User Logins - Create**   | ✅  | ❌    | ❌      |
| **User Logins - Edit**     | ✅  | ❌    | ❌      |

---

## 🚀 Getting Started

### Prerequisites
- .NET 8 SDK
- SQL Server (LocalDB or full instance)
- Node.js 16+ & npm
- Angular CLI: `npm install -g @angular/cli@15`

---

## ⚙️ Backend Setup

### 1. Update Connection String
Edit `Backend/SchoolSystem.API/appsettings.json`:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=YOUR_SERVER;Database=SchoolSystemDb;Trusted_Connection=True;TrustServerCertificate=True;"
  }
}
```
For LocalDB use: `Server=(localdb)\\mssqllocaldb;Database=SchoolSystemDb;Trusted_Connection=True;`

### 2. Install EF Tools & Create Migration
```bash
cd Backend/SchoolSystem.API

# Install EF Core tools (if not installed)
dotnet tool install --global dotnet-ef

# Add initial migration
dotnet ef migrations add InitialCreate --project ../SchoolSystem.Infrastructure --startup-project .

# Run the app (auto-migrates and seeds on startup)
dotnet run
```

### 3. Restore packages and run
```bash
cd Backend
dotnet restore
cd SchoolSystem.API
dotnet run
```
API runs at: `http://localhost:5000`  
Swagger UI: `http://localhost:5000/swagger`

---

## 🌐 Frontend Setup

```bash
cd Frontend/school-system
npm install
ng serve
```
App runs at: `http://localhost:4200`

---

## 👤 Default Seed Accounts

| Role       | Username    | Password       |
|------------|-------------|----------------|
| SuperUser  | superuser   | SuperUser@123  |
| Admin      | admin       | Admin@123      |
| Teacher    | teacher     | Teacher@123    |

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint           | Description         | Auth Required |
|--------|--------------------|---------------------|---------------|
| POST   | /api/auth/login    | Login, returns JWT  | No            |

### Users (SuperUser only)
| Method | Endpoint           | Description         |
|--------|--------------------|---------------------|
| GET    | /api/users         | Get all users       |
| GET    | /api/users/{id}    | Get user by ID      |
| POST   | /api/users         | Create new user     |
| PUT    | /api/users/{id}    | Update user         |

### School Register (All authenticated)
| Method | Endpoint                    | Description           | Roles             |
|--------|-----------------------------|-----------------------|-------------------|
| GET    | /api/schoolregister         | Get all records       | All               |
| GET    | /api/schoolregister/{id}    | Get record by ID      | All               |
| POST   | /api/schoolregister         | Create student record | Admin, SuperUser  |
| PUT    | /api/schoolregister/{id}    | Update student record | Admin, SuperUser  |

---

## 🛠️ Tech Stack

**Backend:**
- .NET 8 Web API (Clean Architecture)
- Entity Framework Core 8 + SQL Server
- JWT Bearer Authentication
- BCrypt.Net password hashing
- Swagger / OpenAPI

**Frontend:**
- Angular 15
- Angular Reactive Forms
- Angular Router with Guards
- HTTP Interceptors (JWT auto-attach)
- Component-level CSS

---

## 📁 Key Files Reference

| File | Purpose |
|------|---------|
| `Domain/Entities/User.cs` | User entity |
| `Domain/Entities/SchoolRegister.cs` | Student record entity |
| `Domain/Enums/Roles.cs` | Role constants |
| `Application/DTOs/Dtos.cs` | All request/response DTOs |
| `Application/Interfaces/IServices.cs` | Service contracts |
| `Infrastructure/Data/AppDbContext.cs` | EF DbContext with seed |
| `Infrastructure/Services/JwtService.cs` | Token generation |
| `Infrastructure/Services/AuthService.cs` | Login logic |
| `Infrastructure/Services/UserService.cs` | User CRUD |
| `Infrastructure/Services/SchoolRegisterService.cs` | Register CRUD |
| `API/Controllers/AuthController.cs` | Login endpoint |
| `API/Controllers/UsersController.cs` | Users (SuperUser only) |
| `API/Controllers/SchoolRegisterController.cs` | Register (role-based) |
| `API/Program.cs` | DI, JWT, CORS, Swagger, Seed |
| `Frontend/.../auth.service.ts` | JWT storage, login/logout |
| `Frontend/.../auth.guard.ts` | Route protection |
| `Frontend/.../jwt.interceptor.ts` | Auto-attach Bearer token |
