using Backend.Data;
using Backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class ClientesController : ControllerBase
    {
        private readonly CreditosDbContext _context;

        public ClientesController(CreditosDbContext context)
        {
            _context = context;
        }

        // GET: api/Clientes
        [HttpGet]
        public async Task<ActionResult<PagedResponse<ClienteDto>>> GetClientes(
            int pageNumber = 1,
            int pageSize = 10,
            string? search = null,
            string? sortField = "Nombre",
            string? sortDirection = "asc"
        )
        {
            if (pageSize > 100) pageSize = 100;

            var query = _context.Clientes.AsQueryable();

            if (!string.IsNullOrEmpty(search))
            {
                search = search.ToLower();
                query = query.Where(c =>
                    c.Identificacion.ToLower().Contains(search) ||
                    c.Nombre.ToLower().Contains(search)
                );
            }

            var totalRecords = await query.CountAsync();

            query = (sortField, sortDirection.ToLower()) switch
            {
                ("Identificacion", "asc") => query.OrderBy(c => c.Identificacion),
                ("Identificacion", "desc") => query.OrderByDescending(c => c.Identificacion),
                ("Nombre", "asc") => query.OrderBy(c => c.Nombre),
                ("Nombre", "desc") => query.OrderByDescending(c => c.Nombre),
                _ => query.OrderBy(c => c.Nombre)
            };

            var clientes = await query
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            var clientesDto = clientes.Select(c => new ClienteDto(c)).ToList();

            return Ok(new PagedResponse<ClienteDto>
            {
                Success = true,
                Message = "Clientes obtenidos correctamente",
                Data = clientesDto,
                PageNumber = pageNumber,
                PageSize = pageSize,
                TotalRecords = totalRecords
            });
        }


        // GET: api/Clientes/5
        [HttpGet("{id}")]
        public async Task<ActionResult<ClienteDto>> GetCliente(int id)
        {
            var cliente = await _context.Clientes.FindAsync(id);
            if (cliente == null) return NotFound();

            return new ClienteDto(cliente);
        }

        // POST: api/Clientes
        [HttpPost]
        public async Task<ActionResult<ClienteDto>> CreateCliente(ClienteCreateDto dto)
        {
            if (await _context.Clientes.AnyAsync(c => c.Identificacion == dto.Identificacion))
            {
                return BadRequest("Ya existe un cliente con esa identificación.");
            }

            var cliente = new Cliente
            {
                Nombre = dto.Nombre,
                Identificacion = dto.Identificacion,
                Correo = dto.Correo,
                Telefono = dto.Telefono
            };

            _context.Clientes.Add(cliente);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetCliente), new { id = cliente.Id }, new ClienteDto(cliente));
        }

        // PUT: api/Clientes/5
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateCliente(int id, ClienteUpdateDto dto)
        {
            if (id != dto.Id) return BadRequest();

            var cliente = await _context.Clientes.FindAsync(id);
            if (cliente == null) return NotFound();

            // Verificar duplicado en otro registro
            if (await _context.Clientes.AnyAsync(c => c.Identificacion == dto.Identificacion && c.Id != id))
            {
                return BadRequest("Otro cliente ya tiene esa identificación.");
            }

            cliente.Nombre = dto.Nombre;
            cliente.Identificacion = dto.Identificacion;
            cliente.Correo = dto.Correo;
            cliente.Telefono = dto.Telefono;

            await _context.SaveChangesAsync();
            return NoContent();
        }

        // DELETE: api/Clientes/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteCliente(int id)
        {
            var cliente = await _context.Clientes.FindAsync(id);
            if (cliente == null) return NotFound();

            _context.Clientes.Remove(cliente);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
