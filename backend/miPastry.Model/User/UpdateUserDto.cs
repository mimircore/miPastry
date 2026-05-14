using System.ComponentModel.DataAnnotations;

namespace miPastry.Model.User;

public class UpdateUserDto
{
    [Required, EmailAddress, MaxLength(256)]
    public string Email { get; set; } = string.Empty;

    [Required, MaxLength(64)]
    public string Username { get; set; } = string.Empty;

    [MaxLength(32)]
    public string Role { get; set; } = "user";
}
