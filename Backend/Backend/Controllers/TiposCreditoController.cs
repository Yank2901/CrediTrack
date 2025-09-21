using Backend.Data;
using Backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authorize]
    public class TiposCreditoController : ControllerBase
    {
        private readonly CreditosDbContext _context;

        public TiposCreditoController(CreditosDbContext context)
        {
            _context = context;
        }

        // GET: api/TiposCredito
        [HttpGet]
        public async Task<ActionResult<PagedResponse<TipoCredito>>> GetTiposCredito(
            int pageNumber = 1,
            int pageSize = 10,
            string? search = null,
            string? sortField = "Codigo",
            string? sortDirection = "asc"
        )
        {
            if (pageSize > 100) pageSize = 100;

            var query = _context.TiposCredito.AsQueryable();

            if (!string.IsNullOrEmpty(search))
            {
                search = search.ToLower();
                query = query.Where(t => t.Codigo.ToLower().Contains(search) || t.Nombre.ToLower().Contains(search));
            }

            var totalRecords = await query.CountAsync();

            query = (sortField, sortDirection.ToLower()) switch
            {
                ("Codigo", "asc") => query.OrderBy(t => t.Codigo),
                ("Codigo", "desc") => query.OrderByDescending(t => t.Codigo),
                ("Nombre", "asc") => query.OrderBy(t => t.Nombre),
                ("Nombre", "desc") => query.OrderByDescending(t => t.Nombre),
                _ => query.OrderBy(t => t.Codigo)
            };

            var tipos = await query
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();

            return Ok(new PagedResponse<TipoCredito>
            {
                Success = true,
                Message = "Tipos de crédito obtenidos correctamente",
                Data = tipos,
                PageNumber = pageNumber,
                PageSize = pageSize,
                TotalRecords = totalRecords
            });
        }

        // GET: api/TiposCredito/5
        [HttpGet("{codigo}")]
        public async Task<ActionResult<TipoCredito>> GetTipoCredito(string codigo)
        {
            var tipoCredito = await _context.TiposCredito.FindAsync(codigo);

            if (tipoCredito == null)
            {
                return NotFound();
            }

            return tipoCredito;
        }

        // POST: api/TiposCredito
        [HttpPost]
        public async Task<ActionResult<ApiResponse<TipoCredito>>> PostTipoCredito(TipoCredito tipo)
        {
            // Validar código único
            if (await _context.TiposCredito.AnyAsync(t => t.Codigo == tipo.Codigo))
            {
                return BadRequest(new ApiResponse<string>
                {
                    Success = false,
                    Message = "El código ya existe"
                });
            }

            _context.TiposCredito.Add(tipo);
            await _context.SaveChangesAsync();

            return Ok(new ApiResponse<TipoCredito>
            {
                Success = true,
                Message = "Tipo de crédito creado correctamente",
                Data = tipo
            });
        }

        // PUT: api/TiposCredito/{codigo}
        [HttpPut("{codigo}")]
        public async Task<ActionResult<ApiResponse<TipoCredito>>> PutTipoCredito(string codigo, TipoCredito tipo)
        {
            if (codigo != tipo.Codigo)
            {
                // Validar que el nuevo código sea único
                if (await _context.TiposCredito.AnyAsync(t => t.Codigo == tipo.Codigo))
                {
                    return BadRequest(new ApiResponse<string>
                    {
                        Success = false,
                        Message = "El nuevo código ya existe"
                    });
                }
            }

            var tipoExistente = await _context.TiposCredito.FindAsync(codigo);
            if (tipoExistente == null)
                return NotFound(new ApiResponse<string> { Success = false, Message = "Tipo de crédito no encontrado" });

            // Si se cambia el código, actualizar las operaciones relacionadas
            if (codigo != tipo.Codigo)
            {
                var operaciones = _context.Operaciones.Where(o => o.TipoCredito == codigo);
                await operaciones.ForEachAsync(o => o.TipoCredito = tipo.Codigo);
            }

            // Actualizar campos restantes
            tipoExistente.Nombre = tipo.Nombre;
            tipoExistente.Nombre = tipo.Nombre;
            tipoExistente.Codigo = tipo.Codigo;

            _context.Entry(tipoExistente).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return Ok(new ApiResponse<TipoCredito>
            {
                Success = true,
                Message = "Tipo de crédito actualizado correctamente",
                Data = tipoExistente
            });
        }
    }
}
