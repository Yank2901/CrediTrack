using Backend.Data;
using Backend.DTOs;
using Backend.Helpers;
using Backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class UsersController : ControllerBase
    {
        private readonly CreditosDbContext _context;

        public UsersController(CreditosDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<PagedResponse<UserDto>>> GetUsers(
            int pageNumber = 1,
            int pageSize = 10,
            string? search = null,
            string? sortField = "Username",
            string? sortDirection = "asc"
        )
        {
            if (pageSize > 100) pageSize = 100;

            var query = _context.Users.AsQueryable();

            if (!string.IsNullOrEmpty(search))
            {
                search = search.ToLower();
                query = query.Where(u => u.Username.ToLower().Contains(search));
            }

            var totalRecords = await query.CountAsync();

            query = (sortField, sortDirection.ToLower()) switch
            {
                ("Username", "asc") => query.OrderBy(u => u.Username),
                ("Username", "desc") => query.OrderByDescending(u => u.Username),
                ("FechaRegistro", "asc") => query.OrderBy(u => u.FechaRegistro),
                ("FechaRegistro", "desc") => query.OrderByDescending(u => u.FechaRegistro),
                _ => query.OrderBy(u => u.Username)
            };

            var users = await query
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            var usersDto = users.Select(u => new UserDto
            {
                Id = u.Id,
                Username = u.Username,
                FechaRegistro = u.FechaRegistro
            }).ToList();

            return Ok(new PagedResponse<UserDto>
            {
                Success = true,
                Message = "Usuarios obtenidos correctamente",
                Data = usersDto,
                PageNumber = pageNumber,
                PageSize = pageSize,
                TotalRecords = totalRecords
            });
        }


        [HttpGet("{id}")]
        public async Task<ActionResult<UserDto>> GetUser(int id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound();

            return new UserDto { Id = user.Id, Username = user.Username, FechaRegistro = user.FechaRegistro };
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateUser(int id, UserDto dto)
        {
            if (id != dto.Id)
                return BadRequest();

            var user = await _context.Users.FindAsync(id);
            if (user == null)
                return NotFound();

            // Validar que el nuevo username no esté registrado por otro usuario
            if (await _context.Users.AnyAsync(u => u.Username == dto.Username && u.Id != id))
            {
                return BadRequest("El nombre de usuario ya está en uso.");
            }

            user.Username = dto.Username;

            await _context.SaveChangesAsync();
            return NoContent();
        }


        [HttpPost("{id}/changepassword")]
        public async Task<IActionResult> ChangePassword(int id, ChangePasswordDto dto)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound();

            if (!PasswordHelper.VerifyPassword(dto.CurrentPassword, user.PasswordHash))
                return BadRequest("Contraseña actual incorrecta.");

            user.PasswordHash = PasswordHelper.HashPassword(dto.NewPassword);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteUser(int id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound();

            _context.Users.Remove(user);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
