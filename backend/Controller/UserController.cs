using miPastry.Domain.Entities;
using miPastry.BusinessLogic.DTOs.Users;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace MiPastry.Api.Controller
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase
    {
        // In-memory storage for users (dem. purp.)
        private static List<User> _users = new();
        public static int nextId = 1;

        [HttpGet("all")]
        public IActionResult GetAllUser()
        {
            var userDtos = _users.Select(u => u.ToDto()).ToList();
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

            return Ok(user.ToDto());
        }
    }
}
