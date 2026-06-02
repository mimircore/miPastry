using AutoMapper;
using miPastry.Model.Auth;
using miPastry.Model.User;
using miPastry.BusinessLogic.Interfaces;
using miPastry.Domain.Entities;
using miPastry.DataAccess.Repositories;

namespace miPastry.BusinessLogic.Services;

public class AuthService : IAuthService
{
    private readonly IRepository<User> _users;
    private readonly IMapper _mapper;

    public AuthService(IRepository<User> users, IMapper mapper)
    {
        _users = users;
        _mapper = mapper;
    }

    public async Task<UserDto?> LoginAsync(LoginDto dto, CancellationToken ct = default)
    {
        var user = await _users.FindAsync(u => u.Email == dto.Email || u.Username == dto.Email, ct: ct);
        if (user is null) return null;

        if (!BCrypt.Net.BCrypt.Verify(dto.Password, user.PasswordHash))
            return null;

        return _mapper.Map<UserDto>(user);
    }

    public async Task<UserDto> RegisterAsync(RegisterDto dto, CancellationToken ct = default)
    {
        var existing = await _users.FindAsync(u => u.Email == dto.Email, ct: ct);
        if (existing is not null)
            throw new InvalidOperationException("Email is already registered.");

        var user = new User
        {
            Email = dto.Email,
            Username = dto.Username,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(dto.Password),
            CreatedAt = DateTime.UtcNow,
            Role = "user"
        };

        await _users.AddAsync(user, ct);
        await _users.SaveChangesAsync(ct);
        return _mapper.Map<UserDto>(user);
    }
}
