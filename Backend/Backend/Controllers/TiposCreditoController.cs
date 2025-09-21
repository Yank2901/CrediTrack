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
        [HttpGet("{id}")]
        public async Task<ActionResult<TipoCredito>> GetTipoCredito(string id)
        {
            var tipoCredito = await _context.TiposCredito.FindAsync(id);

            if (tipoCredito == null)
            {
                return NotFound();
            }

            return tipoCredito;
        }

        private bool TipoCreditoExists(string id)
        {
            return _context.TiposCredito.Any(e => e.Codigo == id);
        }
    }
}
