# Futuras mejoras para CrediTrack

Este documento contiene observaciones y posibles mejoras para la evolución futura del sistema.  
No forman parte del alcance inicial, pero se consideran buenas prácticas a implementar.

## Base de datos
- Hacer que `TipoCredito.Codigo` sea PRIMARY KEY (NOT NULL, UNIQUE).
- Definir `Operaciones.TipoCredito` como FOREIGN KEY.
- Evaluar cambiar `Monto` de `money` a `decimal(18,2)` por precisión.
- Agregar trazabilidad de usuarios y campos `FechaEdicion`.
- Normalizar `Identificacion` y `Nombre` en tabla `Clientes`.

## Backend
- Añadir autenticación y autorización con JWT. ✅
- Crear endpoints para gestión de clientes y créditos. ✅
- Manejo de logs centralizado y auditoría.

## Frontend
- Mejorar validación de formularios. ✅
- Implementar paginación y filtros avanzados en la lista de operaciones. ✅
