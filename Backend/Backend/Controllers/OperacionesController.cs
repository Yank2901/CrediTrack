using Backend.Data;
using Backend.DTOs;
using Backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class OperacionesController : ControllerBase
    {
        private readonly CreditosDbContext _context;

        public OperacionesController(CreditosDbContext context)
        {
            _context = context;
        }

        // GET: api/Operaciones?pageNumber=1&pageSize=10
        [HttpGet]
        public async Task<ActionResult<PagedResponse<OperacionDto>>> GetOperaciones(
            int pageNumber = 1,
            int pageSize = 10,
            string? search = null,         // filtro opcional
            string? sortField = "FechaRegistro", // campo de ordenamiento
            string? sortDirection = "desc"       // "asc" o "desc"
        )
        {
            if (pageSize > 100) pageSize = 100; // límite máximo de 100 registros

            // Consulta base
            var query = _context.Operaciones.AsQueryable();

            // Filtro de búsqueda
            if (!string.IsNullOrEmpty(search))
            {
                search = search.ToLower();
                query = query.Where(o =>
                    o.Identificacion.ToLower().Contains(search) ||
                    o.Nombre.ToLower().Contains(search) ||
                    o.TipoCredito.ToLower().Contains(search)
                );
            }

            var totalRecords = await query.CountAsync();

            // Ordenamiento dinámico
            query = (sortField, sortDirection.ToLower()) switch
            {
                ("Id", "asc") => query.OrderBy(o => o.OperacionId),
                ("Id", "desc") => query.OrderByDescending(o => o.OperacionId),
                ("Nombre", "asc") => query.OrderBy(o => o.Nombre),
                ("Nombre", "desc") => query.OrderByDescending(o => o.Nombre),
                ("TipoCredito", "asc") => query.OrderBy(o => o.TipoCredito),
                ("TipoCredito", "desc") => query.OrderByDescending(o => o.TipoCredito),
                ("Monto", "asc") => query.OrderBy(o => o.Monto),
                ("Monto", "desc") => query.OrderByDescending(o => o.Monto),
                ("FechaInicio", "asc") => query.OrderBy(o => o.FechaInicio),
                ("FechaInicio", "desc") => query.OrderByDescending(o => o.FechaInicio),
                ("PlazoMeses", "asc") => query.OrderBy(o => o.PlazoMeses),
                ("PlazoMeses", "desc") => query.OrderByDescending(o => o.PlazoMeses),
                ("Aprobado", "asc") => query.OrderBy(o => o.Aprobado),
                ("Aprobado", "desc") => query.OrderByDescending(o => o.Aprobado),
                ("FechaRegistro", "asc") => query.OrderBy(o => o.FechaRegistro),
                ("FechaRegistro", "desc") => query.OrderByDescending(o => o.FechaRegistro),
                _ => query.OrderByDescending(o => o.FechaRegistro) // default
            };

            // Paginación
            var operaciones = await query
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            var operacionesDto = operaciones.Select(o => new OperacionDto(o)).ToList();

            return Ok(new PagedResponse<OperacionDto>
            {
                Success = true,
                Message = "Operaciones obtenidas correctamente",
                Data = operacionesDto,
                PageNumber = pageNumber,
                PageSize = pageSize,
                TotalRecords = totalRecords
            });
        }

        // GET: api/Operaciones/5
        [HttpGet("{id}")]
        public async Task<ActionResult<ApiResponse<OperacionDto>>> GetOperacion(int id)
        {
            var operacion = await _context.Operaciones.FindAsync(id);

            if (operacion == null)
                return NotFound(new ApiResponse<OperacionDto>
                {
                    Success = false,
                    Message = "Operación no encontrada"
                });

            return Ok(new ApiResponse<OperacionDto>
            {
                Success = true,
                Message = "Operación obtenida correctamente",
                Data = new OperacionDto(operacion)
            });
        }

        // POST: api/Operaciones
        [HttpPost]
        public async Task<ActionResult<ApiResponse<OperacionDto>>> PostOperacion(OperacionCreateDto dto)
        {
            // Validaciones básicas
            if (dto.Monto <= 0)
                return BadRequest(new ApiResponse<string> { Success = false, Message = "El monto debe ser mayor a 0" });

            if (dto.PlazoMeses <= 0)
                return BadRequest(new ApiResponse<string> { Success = false, Message = "El plazo debe ser mayor a 0" });

            // Validar que el cliente exista
            var cliente = await _context.Clientes
                .FirstOrDefaultAsync(c => c.Identificacion == dto.Identificacion);
            if (cliente == null)
                return BadRequest(new ApiResponse<string> { Success = false, Message = "Cliente no encontrado" });

            // Validar que el tipo de crédito exista por código
            var tipoCredito = await _context.TiposCredito
                .FirstOrDefaultAsync(t => t.Codigo == dto.TipoCredito);
            if (tipoCredito == null)
                return BadRequest(new ApiResponse<string> { Success = false, Message = "Tipo de crédito no válido" });

            var operacion = new Operacion
            {
                Identificacion = dto.Identificacion,
                Nombre = dto.Nombre,
                TipoCredito = dto.TipoCredito, // ahora guarda el código
                Monto = dto.Monto,
                FechaInicio = dto.FechaInicio,
                PlazoMeses = dto.PlazoMeses,
                Aprobado = dto.Aprobado,
                FechaRegistro = DateTime.Now
            };

            _context.Operaciones.Add(operacion);
            await _context.SaveChangesAsync();

            return Ok(new ApiResponse<OperacionDto>
            {
                Success = true,
                Message = "Operación creada exitosamente",
                Data = new OperacionDto(operacion)
            });
        }

        // PUT: api/Operaciones/5
        [HttpPut("{id}")]
        public async Task<ActionResult<ApiResponse<string>>> PutOperacion(int id, Operacion operacion)
        {
            if (id != operacion.OperacionId)
                return BadRequest(new ApiResponse<string> { Success = false, Message = "ID no coincide con la operación" });

            if (operacion.Monto <= 0)
                return BadRequest(new ApiResponse<string> { Success = false, Message = "El monto debe ser mayor a 0" });

            if (operacion.PlazoMeses <= 0)
                return BadRequest(new ApiResponse<string> { Success = false, Message = "El plazo debe ser mayor a 0" });

            // Validar cliente
            var cliente = await _context.Clientes
                .FirstOrDefaultAsync(c => c.Identificacion == operacion.Identificacion);
            if (cliente == null)
                return BadRequest(new ApiResponse<string> { Success = false, Message = "Cliente no encontrado" });

            // Validar tipo de crédito por código
            var tipoCredito = await _context.TiposCredito
                .FirstOrDefaultAsync(t => t.Codigo == operacion.TipoCredito);
            if (tipoCredito == null)
                return BadRequest(new ApiResponse<string> { Success = false, Message = "Tipo de crédito no válido" });

            _context.Entry(operacion).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
                return Ok(new ApiResponse<string> { Success = true, Message = "Operación actualizada correctamente" });
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!_context.Operaciones.Any(e => e.OperacionId == id))
                    return NotFound(new ApiResponse<string> { Success = false, Message = "Operación no encontrada" });

                throw;
            }
        }


        // DELETE: api/Operaciones/5
        [HttpDelete("{id}")]
        public async Task<ActionResult<ApiResponse<string>>> DeleteOperacion(int id)
        {
            var operacion = await _context.Operaciones.FindAsync(id);
            if (operacion == null)
                return NotFound(new ApiResponse<string>
                {
                    Success = false,
                    Message = "Operación no encontrada"
                });

            _context.Operaciones.Remove(operacion);
            await _context.SaveChangesAsync();

            return Ok(new ApiResponse<string>
            {
                Success = true,
                Message = "Operación eliminada correctamente"
            });
        }
    }
}