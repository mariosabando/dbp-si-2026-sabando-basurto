const UTM = [-1.0447, -80.4559];
const info = document.getElementById('info');
const estado = document.getElementById('estado');
const boton = document.getElementById('ubicar');

// 1. Mapa centrado en la UTM
const mapa = L.map('mapa').setView(UTM, 15);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(mapa);
L.marker(UTM).addTo(mapa).bindPopup('UTM');

let marcador;
let circulo;

// 2. Ubicación del usuario
boton.addEventListener('click', () => {
  if (!('geolocation' in navigator)) {
    info.textContent = 'Geolocalización no disponible.';
    return;
  }

  info.textContent = 'Obteniendo ubicación...';
  boton.disabled = true;
  const opciones = {
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 0
  };
  navigator.geolocation.getCurrentPosition(
    mostrarPosicion, mostrarError, opciones
  );
});

function mostrarPosicion(pos) {
  const { latitude, longitude, accuracy } = pos.coords;
  const yo = [latitude, longitude];

  if (marcador) mapa.removeLayer(marcador);
  if (circulo) mapa.removeLayer(circulo);

  marcador = L.marker(yo).addTo(mapa)
    .bindPopup('Usted está aquí').openPopup();
  circulo = L.circle(yo, { radius: accuracy }).addTo(mapa);
  mapa.setView(yo, 16);

  const km = (mapa.distance(yo, UTM) / 1000).toFixed(2);
  info.textContent = `Precisión: ${Math.round(accuracy)} m. Distancia a la UTM: ${km} km`;
  boton.disabled = false;
}

function mostrarError(err) {
  const mensajes = {
    1: 'Permiso denegado por el usuario.',
    2: 'Ubicación no disponible.',
    3: 'Se agotó el tiempo de espera.'
  };
  info.textContent = mensajes[err.code] || 'No se pudo obtener la ubicación.';
  boton.disabled = false;
}

// 3. Estado de la conexión
function actualizarConexion() {
  const enLinea = navigator.onLine;
  estado.textContent = enLinea ? 'En línea' : 'Sin conexión';
  estado.className = enLinea ? 'online' : 'offline';
}

window.addEventListener('online', actualizarConexion);
window.addEventListener('offline', actualizarConexion);
actualizarConexion();
