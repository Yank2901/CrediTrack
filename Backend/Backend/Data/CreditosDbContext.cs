using Backend.Models;
using Microsoft.EntityFrameworkCore;

namespace Backend.Data
{
    public class CreditosDbContext : DbContext
    {
        public CreditosDbContext(DbContextOptions<CreditosDbContext> options) : base(options) { }

        public DbSet<Operacion> Operaciones { get; set; }
        public DbSet<TipoCredito> TiposCredito { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<Cliente> Clientes { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Identificación única en clientes
            modelBuilder.Entity<Cliente>()
                .HasIndex(c => c.Identificacion)
                .IsUnique();
        }
    }
}
