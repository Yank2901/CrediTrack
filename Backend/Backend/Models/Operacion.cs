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
        public string Identificacion { get; set; } = string.Empty;

        [Column(TypeName = "varchar(100)")]
        public string Nombre { get; set; } = string.Empty;

        [Column(TypeName = "varchar(15)")]
        public string TipoCredito { get; set; } = string.Empty;

        [Column(TypeName = "money")]
        public decimal Monto { get; set; }

        [Column(TypeName = "date")]
        public DateTime FechaInicio { get; set; }

        public int PlazoMeses { get; set; }

        public bool Aprobado { get; set; }

        public DateTime FechaRegistro { get; set; }
    }
}
