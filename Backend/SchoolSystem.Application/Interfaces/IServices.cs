using SchoolSystem.Application.DTOs;

namespace SchoolSystem.Application.Interfaces;

public interface IAuthService
{
    Task<ApiResponse<LoginResponse>> LoginAsync(LoginRequest request);
}

public interface IUserService
{
    Task<ApiResponse<UserDto>> CreateUserAsync(CreateUserRequest request);
    Task<ApiResponse<UserDto>> UpdateUserAsync(int id, UpdateUserRequest request);
    Task<ApiResponse<List<UserDto>>> GetAllUsersAsync();
    Task<ApiResponse<UserDto>> GetUserByIdAsync(int id);
}

public interface ISchoolRegisterService
{
    Task<ApiResponse<SchoolRegisterDto>> CreateAsync(CreateSchoolRegisterRequest request, int userId);
    Task<ApiResponse<SchoolRegisterDto>> UpdateAsync(int id, UpdateSchoolRegisterRequest request);
    Task<ApiResponse<List<SchoolRegisterDto>>> GetAllAsync();
    Task<ApiResponse<SchoolRegisterDto>> GetByIdAsync(int id);
}

public interface IJwtService
{
    string GenerateToken(int userId, string username, string role);
}
