using System.ComponentModel.DataAnnotations;

namespace MiPastry.Api.Models;

public class User
{
    [Key]
    public string Email { get; set; } = string.Empty;
    public string? Nickname { get; set; }
    public string? Password { get; set; }
    public string Role { get; set; } = "user";
    public string Wishlist { get; set; } = "[]";
}
