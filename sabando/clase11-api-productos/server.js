const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Recibir JSON y publicar el front-end.
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Base de datos temporal: los cambios se pierden al reiniciar.
let productos = [
  { id: 1, nombre: 'Laptop', precio: 850, categoria: 'Computadoras' },
  { id: 2, nombre: 'Mouse', precio: 15, categoria: 'Accesorios' },
  { id: 3, nombre: 'Teclado', precio: 25, categoria: 'Accesorios' }
];
let siguienteId = 4;

function precioValido(precio) {
  return (typeof precio === 'number' || typeof precio === 'string') &&
    String(precio).trim() !== '' && Number.isFinite(Number(precio)) && Number(precio) >= 0;
}

// GET: listar todos los productos.
app.get('/productos', (req, res) => {
  res.json(productos);
});

// Reto 3: buscar por nombre mediante req.query.
app.get('/buscar', (req, res) => {
  const { nombre } = req.query;
  if (typeof nombre !== 'string' || !nombre.trim()) {
    return res.status(400).json({ error: 'Debe proporcionar el parámetro nombre' });
  }
  const resultados = productos.filter(p => p.nombre.toLowerCase().includes(nombre.trim().toLowerCase()));
  res.json(resultados);
});

// GET: consultar por ID.
app.get('/productos/:id', (req, res) => {
  const producto = productos.find(p => p.id === Number(req.params.id));
  if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
  res.json(producto);
});

// POST: crear un producto con categoría y validar precio.
app.post('/productos', (req, res) => {
  const { nombre, precio, categoria = 'Sin categoría' } = req.body || {};
  if (typeof nombre !== 'string' || !nombre.trim() || precio === undefined) {
    return res.status(400).json({ error: 'Nombre y precio son obligatorios' });
  }
  if (!precioValido(precio)) {
    return res.status(400).json({ error: 'El precio debe ser un número válido y no negativo' });
  }
  if (typeof categoria !== 'string' || !categoria.trim()) {
    return res.status(400).json({ error: 'Categoría inválida' });
  }
  const nuevo = { id: siguienteId++, nombre: nombre.trim(), precio: Number(precio), categoria: categoria.trim() };
  productos.push(nuevo);
  res.status(201).json(nuevo);
});

// PUT: actualizar únicamente los campos enviados.
app.put('/productos/:id', (req, res) => {
  const producto = productos.find(p => p.id === Number(req.params.id));
  if (!producto) return res.status(404).json({ error: 'Producto no encontrado' });
  const { nombre, precio, categoria } = req.body || {};
  if (precio !== undefined && !precioValido(precio)) {
    return res.status(400).json({ error: 'El precio debe ser un número válido y no negativo' });
  }
  if (nombre !== undefined && (typeof nombre !== 'string' || !nombre.trim())) {
    return res.status(400).json({ error: 'Nombre inválido' });
  }
  if (categoria !== undefined && (typeof categoria !== 'string' || !categoria.trim())) {
    return res.status(400).json({ error: 'Categoría inválida' });
  }
  if (nombre !== undefined) producto.nombre = nombre.trim();
  if (precio !== undefined) producto.precio = Number(precio);
  if (categoria !== undefined) producto.categoria = categoria.trim();
  res.json(producto);
});

// DELETE: eliminar un producto por ID.
app.delete('/productos/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!productos.some(p => p.id === id)) {
    return res.status(404).json({ error: 'Producto no encontrado' });
  }
  productos = productos.filter(p => p.id !== id);
  res.json({ mensaje: 'Producto eliminado' });
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'JSON inválido' });
  res.status(500).json({ error: 'Error interno del servidor' });
});

app.listen(PORT, () => console.log(`Servidor en http://localhost:${PORT}`));
