using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Backend.Models
{
    [Table("TipoCredito")]
    public class TipoCredito
    {
        [Key]
        [Column(TypeName = "varchar(15)")]
        public string Codigo { get; set; } = string.Empty;

        [Column(TypeName = "varchar(60)")]
        public string Nombre { get; set; } = string.Empty;
    }
}
