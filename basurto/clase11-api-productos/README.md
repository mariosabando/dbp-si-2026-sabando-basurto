# Práctica 11: API REST de productos

Desarrollo Basado en Plataformas (SI) — Universidad Técnica de Manabí.
Mario Joe Sabando Pazmiño y Kevin Ariel Basurto Zambrano.

## Ejecutar

Desde esta carpeta, con Node.js 18 o superior:

```bash
npm install
node server.js
```

Abrir http://localhost:3000. Los datos se almacenan en memoria. Para restaurar los tres productos iniciales, detener con Ctrl+C y reiniciar.

## Pruebas con Thunder Client

Ejecutar en orden desde un servidor recién iniciado. URL base: http://localhost:3000. Para POST y PUT seleccionar Body > JSON.

| Método | Ruta | JSON | Estado esperado |
|---|---|---|---|
| GET | /productos | — | 200 |
| POST | /productos | {"nombre":"Monitor","precio":180} | 201 |
| POST | /productos | {"nombre":"Monitor"} | 400 |
| PUT | /productos/2 | {"precio":20} | 200 |
| DELETE | /productos/3 | — | 200 |
| GET | /productos/3 | — | 404 |

Verificar también GET /productos/2 y GET /productos/99 (200 y 404).

## Cuatro retos

- POST /productos con {"nombre":"Audífonos","precio":35,"categoria":"Accesorios"} debe devolver 201.
- PUT /productos/2 con {"categoria":"Periféricos"} debe devolver 200.
- POST /productos con {"nombre":"Prueba","precio":-5} y PUT /productos/2 con {"precio":"abc"} deben devolver 400.
- GET /buscar?nombre=mouse debe devolver 200 con Mouse. GET /buscar sin parámetro devuelve 400.
- Desde la página, agregar dos productos y eliminar uno con el botón Eliminar. La lista se actualiza con fetch.

La categoría del formulario es obligatoria. En la API se asigna «Sin categoría» si se omite en POST, para conservar la compatibilidad con la prueba original de la docente. PUT conserva los campos no enviados.

No subir node_modules. Capturar las respuestas reales y la página funcionando para el informe.
