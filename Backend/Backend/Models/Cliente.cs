using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Backend.Models
{
    public class Cliente
    {
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int Id { get; set; }

        [Column(TypeName = "varchar(100)")]
        [Required]
        public string Nombre { get; set; } = string.Empty;

        [Column(TypeName = "varchar(10)")]
        [Required]
        [MaxLength(10)]
        public string Identificacion { get; set; } = string.Empty;

        [Column(TypeName = "varchar(100)")]
        public string Correo { get; set; } = string.Empty;

        [Column(TypeName = "varchar(20)")]
        public string Telefono { get; set; } = string.Empty;

        [Column(TypeName = "date")]
        public DateTime FechaRegistro { get; set; } = DateTime.Now;
    }
}
