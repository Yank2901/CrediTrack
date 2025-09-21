using Backend.Models;

namespace Backend.DTOs
{
    public class OperacionCreateDto
    {
        public string Identificacion { get; set; } = string.Empty;
        public string Nombre { get; set; } = string.Empty;
        public string TipoCredito { get; set; } = string.Empty;
        public decimal Monto { get; set; }
        public DateTime FechaInicio { get; set; }
        public int PlazoMeses { get; set; }
        public bool Aprobado { get; set; }
    }

    public class OperacionDto
    {
        public int Id { get; set; }
        public string Identificacion { get; set; } = string.Empty;
        public string Nombre { get; set; } = string.Empty;
        public string TipoCredito { get; set; } = string.Empty;
        public decimal Monto { get; set; }
        public DateTime FechaInicio { get; set; }
        public int PlazoMeses { get; set; }
        public bool Aprobado { get; set; }
        public DateTime FechaRegistro { get; set; }
        public DateTime FechaFin { get; set; }

        public OperacionDto(Operacion operacion)
        {
            Id = operacion.OperacionId;
            Identificacion = operacion.Identificacion;
            Nombre = operacion.Nombre;
            TipoCredito = operacion.TipoCredito;
            Monto = operacion.Monto;
            FechaInicio = operacion.FechaInicio;
            PlazoMeses = operacion.PlazoMeses;
            Aprobado = operacion.Aprobado;
            FechaRegistro = operacion.FechaRegistro;
            FechaFin = operacion.FechaFin;
        }
    }
}
