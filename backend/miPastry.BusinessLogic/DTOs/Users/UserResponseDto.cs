namespace miPastry.BusinessLogic.DTOs.Users;

public class UserResponseDto
{
    public int Id { get; set; }
    public string Email { get; set; } = string.Empty;
    public string Username { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
    public string Role { get; set; } = string.Empty;
    public string Wishlist { get; set; } = string.Empty;
}
