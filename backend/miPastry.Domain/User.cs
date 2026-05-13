using System.ComponentModel.DataAnnotations;

namespace miPastry.Domain;

public class User
{
    [Key]
    public int Id { get; set; }
    public string Email { get; set; } = string.Empty;
    public string Username { get; set; } = string.Empty;
    public string PasswordHash { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public string Role { get; set; } = "user";
    public string Wishlist { get; set; } = "[]";
}
