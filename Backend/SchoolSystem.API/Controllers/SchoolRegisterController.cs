using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using SchoolSystem.Application.DTOs;
using SchoolSystem.Application.Interfaces;
using SchoolSystem.Domain.Enums;

namespace SchoolSystem.API.Controllers;

[ApiController]
[Route("api/[controller]")]
[Authorize]
public class SchoolRegisterController : ControllerBase
{
    private readonly ISchoolRegisterService _service;

    public SchoolRegisterController(ISchoolRegisterService service)
    {
        _service = service;
    }

    // All roles can view
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var result = await _service.GetAllAsync();
        return Ok(result);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var result = await _service.GetByIdAsync(id);
        if (!result.Success) return NotFound(result);
        return Ok(result);
    }

    // Only Admin and SuperUser can create
    [HttpPost]
    [Authorize(Roles = $"{Roles.Admin},{Roles.SuperUser}")]
    public async Task<IActionResult> Create([FromBody] CreateSchoolRegisterRequest request)
    {
        var userId = int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);
        var result = await _service.CreateAsync(request, userId);
        if (!result.Success) return BadRequest(result);
        return CreatedAtAction(nameof(GetById), new { id = result.Data!.Id }, result);
    }

    // Only Admin and SuperUser can update
    [HttpPut("{id}")]
    [Authorize(Roles = $"{Roles.Admin},{Roles.SuperUser}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateSchoolRegisterRequest request)
    {
        var result = await _service.UpdateAsync(id, request);
        if (!result.Success) return BadRequest(result);
        return Ok(result);
    }
}
