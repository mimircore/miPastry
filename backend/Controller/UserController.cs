using miPastry.Domain;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using AutoMapper;
using miPastry.BusinessLogic.DTOs;

namespace MiPastry.Api.Controller
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        // TODO: Здесь нужно произвести рефакторинг:
        // 1. Удалить статический список _users и перенести логику в UserService.
        // 2. Внедрить IUserService через конструктор вместо IMapper.
        // 3. Вызывать методы IUserService внутри эндпоинтов.

        // In-memory storage for users (dem. purp.)
        private static List<User> _users = new();
        public static int nextId = 1;
        private readonly IMapper _mapper;

        public UserController(IMapper mapper)
        {
            _mapper = mapper;
        }

        [HttpGet("all")]
        public IActionResult GetAllUser()
        {
            var userDtos = _mapper.Map<List<UserDto>>(_users);
            return Ok(userDtos);
        }

        [HttpGet("{id}")]
        public IActionResult GetUserById(int id)
        {
            var user = _users.FirstOrDefault(u => u.Id == id);

            if (user == null)
            {
                return NotFound(new { Message = $"User with ID {id} not found" });
            }

            var userDto = _mapper.Map<UserDto>(user);
            return Ok(userDto);
        }

        [HttpPost]
        public IActionResult CreateUser([FromBody] RegisterDto registerDto)
        {
            var user = _mapper.Map<User>(registerDto);
            
            user.Id = nextId++;
            user.CreatedAt = DateTime.UtcNow;
            user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(registerDto.Password);

            _users.Add(user);

            var userDto = _mapper.Map<UserDto>(user);
            return Created($"/api/users/{user.Id}", userDto);
        }

        [HttpPut("{id}")]
        public IActionResult UpdateUser(int id, [FromBody] UserDto updatedUser)
        {
            var existingUser = _users.FirstOrDefault(u => u.Id == id);
            if (existingUser == null)
            {
                return NotFound(new { Message = $"User with ID {id} not found" });
            }

            existingUser.Username = updatedUser.Username;
            existingUser.Email = updatedUser.Email;
            
            // Note: Password update would typically be a separate endpoint

            var userDto = _mapper.Map<UserDto>(existingUser);
            return Ok(userDto);
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteUser(int id)
        {
            var user = _users.FirstOrDefault(u => u.Id == id);

            if (user == null)
            {
                return NotFound(new { Message = $"User with ID {id} not found" });
            }

            _users.Remove(user);

            return NoContent();
        }
    }
}
