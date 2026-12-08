const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');
const mensaje = document.getElementById('mensaje');

async function peticion(url, opciones) {
  const respuesta = await fetch(url, opciones);
  const datos = await respuesta.json();
  if (!respuesta.ok) throw new Error(datos.error || 'Error en la solicitud');
  return datos;
}
async function cargarProductos() {
  try {
    const productos = await peticion('/productos');
    lista.replaceChildren();
    productos.forEach(p => {
      const li = document.createElement('li');
      const texto = document.createElement('span');
      texto.textContent = `${p.id} - ${p.nombre}: $${p.precio} - Categoría: ${p.categoria}`;
      const boton = document.createElement('button');
      boton.textContent = 'Eliminar';
      boton.addEventListener('click', () => eliminarProducto(p.id));
      li.append(texto, boton);
      lista.appendChild(li);
    });
  } catch (error) { mensaje.textContent = error.message; }
}
async function eliminarProducto(id) {
  try {
    await peticion(`/productos/${id}`, { method: 'DELETE' });
    mensaje.textContent = '';
    await cargarProductos();
  } catch (error) { mensaje.textContent = error.message; }
}
formulario.addEventListener('submit', async e => {
  e.preventDefault();
  try {
    await peticion('/productos', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre: document.getElementById('nombre').value, precio: Number(document.getElementById('precio').value), categoria: document.getElementById('categoria').value })
    });
    formulario.reset();
    mensaje.textContent = '';
    await cargarProductos();
  } catch (error) { mensaje.textContent = error.message; }
});
cargarProductos();
