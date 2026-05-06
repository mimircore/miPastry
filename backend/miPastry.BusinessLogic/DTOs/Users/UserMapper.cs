using miPastry.Domain.Entities;

namespace miPastry.BusinessLogic.DTOs.Users;

public static class UserMapper
{
    public static UserResponseDto ToDto(this User user)
    {
        return new UserResponseDto
        {
            Id = user.Id,
            Email = user.Email,
            Username = user.Username,
            CreatedAt = user.CreatedAt,
            Role = user.Role,
            Wishlist = user.Wishlist
        };
    }

    public static User ToEntity(this UserRegistrationDto dto)
    {
        return new User
        {
            Email = dto.Email,
            Username = dto.Username,
            Password = dto.Password, // В реальном проекте здесь должен быть хэш пароля
            CreatedAt = DateTime.UtcNow,
            Role = "user",
            Wishlist = "[]"
        };
    }
}
