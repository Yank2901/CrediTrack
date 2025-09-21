namespace Backend.Models
{
    public class ClienteCreateDto
    {
        public string Nombre { get; set; } = string.Empty;
        public string Identificacion { get; set; } = string.Empty;
        public string Correo { get; set; } = string.Empty;
        public string Telefono { get; set; } = string.Empty;
    }

    public class ClienteUpdateDto
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string Identificacion { get; set; } = string.Empty;
        public string Correo { get; set; } = string.Empty;
        public string Telefono { get; set; } = string.Empty;
    }

    public class ClienteDto
    {
        public int Id { get; set; }
        public string Nombre { get; set; } = string.Empty;
        public string Identificacion { get; set; } = string.Empty;
        public string Correo { get; set; } = string.Empty;
        public string Telefono { get; set; } = string.Empty;
        public DateTime FechaRegistro { get; set; }

        public ClienteDto(Cliente cliente)
        {
            Id = cliente.Id;
            Nombre = cliente.Nombre;
            Identificacion = cliente.Identificacion;
            Correo = cliente.Correo;
            Telefono = cliente.Telefono;
            FechaRegistro = cliente.FechaRegistro;
        }
    }
}

