namespace Backend.Models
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
}
