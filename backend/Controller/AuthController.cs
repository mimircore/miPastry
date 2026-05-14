using Microsoft.AspNetCore.Mvc;
using miPastry.Model.Auth;
using miPastry.BusinessLogic.Interfaces;

namespace MiPastry.Api.Controller;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _auth;
    public AuthController(IAuthService auth) => _auth = auth;

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterDto dto, CancellationToken ct)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);
        try
        {
            var user = await _auth.RegisterAsync(dto, ct);
            return Created($"/api/user/{user.Id}", user);
        }
        catch (InvalidOperationException ex)
        {
            return Conflict(new { error = ex.Message });
        }
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginDto dto, CancellationToken ct)
    {
        if (!ModelState.IsValid) return ValidationProblem(ModelState);

        var user = await _auth.LoginAsync(dto, ct);
        return user is null
            ? Unauthorized(new { error = "Invalid email or password." })
            : Ok(user);
    }
}
