-- Inserta clientes únicos a partir de operaciones existentes
INSERT INTO Clientes (Identificacion, Nombre, FechaRegistro, Correo, Telefono)
SELECT DISTINCT
    o.Identificacion,
    o.Nombre,
    GETDATE() AS FechaRegistro,
    '' AS Correo,
    '' AS Telefono
FROM Operaciones o
LEFT JOIN Clientes c ON c.Identificacion = o.Identificacion
WHERE c.Identificacion IS NULL;
