using miPastry.BusinessLogic.DTOs;

namespace miPastry.BusinessLogic.Interfaces;

public interface IUserService
{
    Task<IEnumerable<UserDto>> GetAllUsersAsync();
    Task<UserDto?> GetUserByIdAsync(int id);
    Task<UserDto> CreateUserAsync(RegisterDto registerDto);
    Task<UserDto?> UpdateUserAsync(int id, UserDto updatedUser);
    Task<bool> DeleteUserAsync(int id);
}
