using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Data
{
    public class CreditosDbContext : DbContext
    {
        public CreditosDbContext(DbContextOptions<CreditosDbContext> options) : base(options) { }
        
        public DbSet<Operacion> Operaciones { get; set; }
        public DbSet<TipoCredito> TiposCredito { get; set; }
    }
}
