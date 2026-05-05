using MiPastry.Api.Domain;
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

        [HttpGet(template:"all")]
        public IActionResult GetAllUser()
        {
            return Ok(_users);
        }

        [HttpGet(template:"{id}")]
        public IActionResult GetUserById(int id)
        {
            var user = _users.FirstOrDefault(u => u.Id == id);

            if (user == null)
            {
                return NotFound(new { Message = $"User with ID {id} not found" });
            }

            return Ok(user);
<<<<<<< Updated upstream
        }   
=======
        }






        [HttpPost]
        public IActionResult CreateUser([FromBody] User user)
        {
            user.Id = nextId++;
            user.CreatedAt = DateTime.UtcNow;

            _users.Add(user);

            return Created($"/api/users/{user.Id}", user);
        }

        [HttpPut("{id}")]
        public IActionResult UpdateUser(int id, [FromBody] User updatedUser)
        {
            var existingUser = _users.FirstOrDefault(u => u.Id == id);
            if (existingUser == null)
            {
                return NotFound(new { Message = $"User with ID {id} not found" });
            }

            existingUser.Username = updatedUser.Username;
            existingUser.Email = updatedUser.Email;

            return Ok(existingUser);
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
>>>>>>> Stashed changes
    }
}
