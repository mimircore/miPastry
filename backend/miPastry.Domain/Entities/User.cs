using System.ComponentModel.DataAnnotations;

namespace miPastry.Domain.Entities;

public class User
{
    [Key]
    public int Id { get; set; }
    public string Email { get; set; } = string.Empty;
    public string Username { get; set; } = string.Empty;
    public string? Password { get; set; }
    public DateTime CreatedAt { get; set; }
    public string Role { get; set; } = "user";
    public string Wishlist { get; set; } = "[]";
}
