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
        public async Task<ActionResult<PagedResponse<OperacionDto>>> GetOperaciones(int pageNumber = 1, int pageSize = 10)
        {
            var totalRecords = await _context.Operaciones.CountAsync();

            var operaciones = await _context.Operaciones
                .OrderByDescending(o => o.FechaRegistro)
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

            // Validar que el tipo de crédito exista
            var tipoCredito = await _context.TiposCredito
                .FirstOrDefaultAsync(t => t.Nombre == dto.TipoCredito);
            if (tipoCredito == null)
                return BadRequest(new ApiResponse<string> { Success = false, Message = "Tipo de crédito no válido" });

            var operacion = new Operacion
            {
                Identificacion = dto.Identificacion,
                Nombre = dto.Nombre,
                TipoCredito = dto.TipoCredito,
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

            // Validar tipo de crédito
            var tipoCredito = await _context.TiposCredito
                .FirstOrDefaultAsync(t => t.Nombre == operacion.TipoCredito);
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