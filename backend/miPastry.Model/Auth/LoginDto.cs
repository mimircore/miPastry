using System.ComponentModel.DataAnnotations;

namespace miPastry.Model.Auth;

public class LoginDto
{
    [Required, MaxLength(256)]
    public string Email { get; set; } = string.Empty;

    [Required, MinLength(6), MaxLength(128)]
    public string Password { get; set; } = string.Empty;
}
