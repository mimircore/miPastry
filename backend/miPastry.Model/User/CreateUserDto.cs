using System.ComponentModel.DataAnnotations;

namespace miPastry.Model.User;

public class CreateUserDto
{
    [Required, EmailAddress, MaxLength(256)]
    public string Email { get; set; } = string.Empty;

    [Required, MaxLength(64)]
    public string Username { get; set; } = string.Empty;

    [Required, MinLength(6), MaxLength(128)]
    public string Password { get; set; } = string.Empty;

    [MaxLength(32)]
    public string Role { get; set; } = "user";
}
