const express = require('express');
const app = express();
const PORT = 3000;

// Ruta principal
app.get('/', (req, res) => {
    res.redirect('/integrantes');
});

// Ruta para mostrar el mensaje
app.get('/mensaje', (req, res) => {
    res.json({ mensaje: 'Hola desde el servidor' });
});

// Ruta para mostrar los integrantes
app.get('/integrantes', (req, res) => {
    res.send(`
        <h1>Integrantes</h1>
        <p>Nombre: Kevin Ariel Basurto Zambrano</p>
        <p>Asignatura: Desarrollo Basado en Plataformas (SI) </p>
    `);
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
    console.log(`Mensaje: http://localhost:${PORT}/mensaje`);
    console.log(`Integrantes: http://localhost:${PORT}/integrantes`);
});
