using Microsoft.EntityFrameworkCore;
using SchoolSystem.Application.DTOs;
using SchoolSystem.Application.Interfaces;
using SchoolSystem.Domain.Entities;
using SchoolSystem.Infrastructure.Data;

namespace SchoolSystem.Infrastructure.Services;

public class SchoolRegisterService : ISchoolRegisterService
{
    private readonly AppDbContext _context;

    public SchoolRegisterService(AppDbContext context)
    {
        _context = context;
    }

    public async Task<ApiResponse<SchoolRegisterDto>> CreateAsync(CreateSchoolRegisterRequest request, int userId)
    {
        if (await _context.SchoolRegisters.AnyAsync(s => s.StudentNumber == request.StudentNumber))
            return ApiResponse<SchoolRegisterDto>.Fail("Student number already exists.");

        var record = new SchoolRegister
        {
            StudentName = request.StudentName,
            StudentNumber = request.StudentNumber,
            Grade = request.Grade,
            Section = request.Section,
            DateOfBirth = request.DateOfBirth,
            GuardianName = request.GuardianName,
            GuardianContact = request.GuardianContact,
            Address = request.Address,
            EnrollmentDate = request.EnrollmentDate,
            CreatedByUserId = userId,
            CreatedAt = DateTime.UtcNow,
            IsActive = true
        };

        _context.SchoolRegisters.Add(record);
        await _context.SaveChangesAsync();

        return ApiResponse<SchoolRegisterDto>.Ok(MapToDto(record), "Student registered successfully.");
    }

    public async Task<ApiResponse<SchoolRegisterDto>> UpdateAsync(int id, UpdateSchoolRegisterRequest request)
    {
        var record = await _context.SchoolRegisters.FindAsync(id);
        if (record == null)
            return ApiResponse<SchoolRegisterDto>.Fail("Record not found.");

        record.StudentName = request.StudentName;
        record.Grade = request.Grade;
        record.Section = request.Section;
        record.DateOfBirth = request.DateOfBirth;
        record.GuardianName = request.GuardianName;
        record.GuardianContact = request.GuardianContact;
        record.Address = request.Address;
        record.IsActive = request.IsActive;
        record.UpdatedAt = DateTime.UtcNow;

        await _context.SaveChangesAsync();
        return ApiResponse<SchoolRegisterDto>.Ok(MapToDto(record), "Record updated successfully.");
    }

    public async Task<ApiResponse<List<SchoolRegisterDto>>> GetAllAsync()
    {
        var records = await _context.SchoolRegisters
            .OrderByDescending(s => s.CreatedAt)
            .ToListAsync();
        return ApiResponse<List<SchoolRegisterDto>>.Ok(records.Select(MapToDto).ToList());
    }

    public async Task<ApiResponse<SchoolRegisterDto>> GetByIdAsync(int id)
    {
        var record = await _context.SchoolRegisters.FindAsync(id);
        if (record == null)
            return ApiResponse<SchoolRegisterDto>.Fail("Record not found.");
        return ApiResponse<SchoolRegisterDto>.Ok(MapToDto(record));
    }

    private static SchoolRegisterDto MapToDto(SchoolRegister s) => new()
    {
        Id = s.Id,
        StudentName = s.StudentName,
        StudentNumber = s.StudentNumber,
        Grade = s.Grade,
        Section = s.Section,
        DateOfBirth = s.DateOfBirth,
        GuardianName = s.GuardianName,
        GuardianContact = s.GuardianContact,
        Address = s.Address,
        IsActive = s.IsActive,
        EnrollmentDate = s.EnrollmentDate,
        CreatedAt = s.CreatedAt
    };
}
