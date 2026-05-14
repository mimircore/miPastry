using miPastry.Model.Auth;
using miPastry.Model.User;

namespace miPastry.BusinessLogic.Interfaces;

public interface IAuthService
{
    Task<UserDto?> LoginAsync(LoginDto dto, CancellationToken ct = default);
    Task<UserDto> RegisterAsync(RegisterDto dto, CancellationToken ct = default);
}
