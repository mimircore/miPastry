using System.ComponentModel.DataAnnotations;

namespace MiPastry.Api.Domain;

public class User
{
    public int Id { get; set; }
    [Key]
    public string Email { get; set; } = string.Empty;
    public string Username { get; set; } = string.Empty;
    public string? Password { get; set; }
    public DateTime CreatedAt { get; set; }
    public string Role { get; set; } = "user";
    public string Wishlist { get; set; } = "[]";
}
