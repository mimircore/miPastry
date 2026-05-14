using Microsoft.AspNetCore.Mvc;
using miPastry.BusinessLogic.DTOs;
using miPastry.BusinessLogic.Interfaces;

namespace MiPastry.Api.Controller;

[Route("api/[controller]")]
[ApiController]
public class UserController : ControllerBase
{
    private readonly IUserService _userService;

    public UserController(IUserService userService)
    {
        _userService = userService;
    }

    [HttpGet("all")]
    public async Task<IActionResult> GetAllUsers()
    {
        var users = await _userService.GetAllUsersAsync();
        return Ok(users);
    }

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetUserById(int id)
    {
        var user = await _userService.GetUserByIdAsync(id);
        if (user is null)
            return NotFound(new { Message = $"User with ID {id} not found" });

        return Ok(user);
    }

    [HttpPost]
    public async Task<IActionResult> CreateUser([FromBody] RegisterDto registerDto)
    {
        var userDto = await _userService.CreateUserAsync(registerDto);
        return Created($"/api/user/{userDto.Id}", userDto);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> UpdateUser(int id, [FromBody] UserDto updatedUser)
    {
        var userDto = await _userService.UpdateUserAsync(id, updatedUser);
        if (userDto is null)
            return NotFound(new { Message = $"User with ID {id} not found" });

        return Ok(userDto);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> DeleteUser(int id)
    {
        var deleted = await _userService.DeleteUserAsync(id);
        if (!deleted)
            return NotFound(new { Message = $"User with ID {id} not found" });

        return NoContent();
    }
}
