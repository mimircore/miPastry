using AutoMapper;
using Microsoft.EntityFrameworkCore;
using miPastry.BusinessLogic.DTOs;
using miPastry.BusinessLogic.Interfaces;
using miPastry.Domain;
using miPastry.Infrastructure.Data;

namespace miPastry.BusinessLogic.Services;

public class UserService : IUserService
{
    private readonly AppDbContext _db;
    private readonly IMapper _mapper;

    public UserService(AppDbContext db, IMapper mapper)
    {
        _db = db;
        _mapper = mapper;
    }

    public async Task<IEnumerable<UserDto>> GetAllUsersAsync()
    {
        var users = await _db.Users.ToListAsync();
        return _mapper.Map<IEnumerable<UserDto>>(users);
    }

    public async Task<UserDto?> GetUserByIdAsync(int id)
    {
        var user = await _db.Users.FindAsync(id);
        return user is null ? null : _mapper.Map<UserDto>(user);
    }

    public async Task<UserDto> CreateUserAsync(RegisterDto registerDto)
    {
        var user = _mapper.Map<User>(registerDto);
        user.CreatedAt = DateTime.UtcNow;
        user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(registerDto.Password);

        _db.Users.Add(user);
        await _db.SaveChangesAsync();

        return _mapper.Map<UserDto>(user);
    }

    public async Task<UserDto?> UpdateUserAsync(int id, UserDto updatedUser)
    {
        var user = await _db.Users.FindAsync(id);
        if (user is null) return null;

        user.Username = updatedUser.Username;
        user.Email = updatedUser.Email;

        await _db.SaveChangesAsync();
        return _mapper.Map<UserDto>(user);
    }

    public async Task<bool> DeleteUserAsync(int id)
    {
        var user = await _db.Users.FindAsync(id);
        if (user is null) return false;

        _db.Users.Remove(user);
        await _db.SaveChangesAsync();
        return true;
    }
}
