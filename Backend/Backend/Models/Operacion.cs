using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Backend.Models
{
    public class Operacion
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int OperacionId { get; set; }

        [Column(TypeName = "varchar(10)")]
        [Required]
        public string Identificacion { get; set; } = string.Empty;

        [Column(TypeName = "varchar(100)")]
        [Required]
        public string Nombre { get; set; } = string.Empty;

        [Column(TypeName = "varchar(15)")]
        [Required]
        public string TipoCredito { get; set; } = string.Empty;

        [Column(TypeName = "money")]
        [Range(0.01, double.MaxValue, ErrorMessage = "El monto debe ser mayor a 0.")]
        public decimal Monto { get; set; }

        [Column(TypeName = "date")]
        public DateTime FechaInicio { get; set; }

        [Range(1, int.MaxValue, ErrorMessage = "El plazo debe ser mayor a 0 meses.")]
        public int PlazoMeses { get; set; }

        public bool Aprobado { get; set; }

        public DateTime FechaRegistro { get; set; } = DateTime.Now;

        [NotMapped]
        public DateTime FechaFin => FechaInicio.AddMonths(PlazoMeses);
    }
}
