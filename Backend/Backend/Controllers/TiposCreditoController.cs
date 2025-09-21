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
        public async Task<ActionResult<IEnumerable<TipoCredito>>> GetTiposCredito()
        {
            return await _context.TiposCredito.ToListAsync();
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
    }
}
