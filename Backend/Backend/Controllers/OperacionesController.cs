using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Backend.Data;
using Backend.Models;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class OperacionesController : ControllerBase
    {
        private readonly CreditosDbContext _context;

        public OperacionesController(CreditosDbContext context)
        {
            _context = context;
        }

        // GET: api/Operaciones
        [HttpGet]
        public async Task<ActionResult<IEnumerable<OperacionDto>>> GetOperaciones()
        {
            var operaciones = await _context.Operaciones.ToListAsync();

            var operacionesDto = operaciones.Select(o => new OperacionDto(o)).ToList();

            return operacionesDto;
        }

        // GET: api/Operaciones/5
        [HttpGet("{id}")]
        public async Task<ActionResult<OperacionDto>> GetOperacion(int id)
        {
            var operacion = await _context.Operaciones.FindAsync(id);

            if (operacion == null)
            {
                return NotFound();
            }

            return Ok(new OperacionDto(operacion)); ;
        }

        // PUT: api/Operaciones/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutOperacion(int id, Operacion operacion)
        {
            if (id != operacion.OperacionId)
            {
                return BadRequest();
            }

            if (operacion.Monto <= 0)
            {
                return BadRequest("El monto debe ser un valor positivo.");
            }
            
            _context.Entry(operacion).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!OperacionExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/Operaciones
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Operacion>> PostOperacion(OperacionCreateDto operacionDto)
        {
            if (operacionDto.Monto <= 0)
            {
                return BadRequest("El monto debe ser un valor positivo");
            }

            var operacion = new Operacion
            {
                Identificacion = operacionDto.Identificacion,
                Nombre = operacionDto.Nombre,
                TipoCredito = operacionDto.TipoCredito,
                Monto = operacionDto.Monto,
                FechaInicio = operacionDto.FechaInicio,
                PlazoMeses = operacionDto.PlazoMeses,
                Aprobado = operacionDto.Aprobado,
            };

            _context.Operaciones.Add(operacion);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetOperacion), new { id = operacion.OperacionId }, operacion);
        }

        // DELETE: api/Operaciones/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteOperacion(int id)
        {
            var operacion = await _context.Operaciones.FindAsync(id);
            if (operacion == null)
            {
                return NotFound();
            }

            _context.Operaciones.Remove(operacion);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool OperacionExists(int id)
        {
            return _context.Operaciones.Any(e => e.OperacionId == id);
        }
    }
}
