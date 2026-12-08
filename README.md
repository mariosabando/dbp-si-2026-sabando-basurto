# Desarrollo Basado en Plataformas (SI)

## Universidad Técnica de Manabí

- **Carrera:** Sistemas de Información
- **Docente:** Ing. Tatiana Zambrano, Ph.D.
- **Periodo:** Septiembre 2026 – Enero 2027
- **Paralelo:** B

## Integrantes

| Mario Joe Sabando Pazmiño | mariosabando |
| Kevin Ariel Basurto Zambrano | PENDIENTE |

## Descripción del repositorio

Repositorio académico colaborativo destinado al almacenamiento y control de versiones de los proyectos desarrollados en la asignatura Desarrollo Basado en Plataformas, utilizando Git y GitHub.

## Proyectos desarrollados

### Clase 10 – Mi primer backend

Creación de un servidor básico utilizando Node.js y Express, mediante rutas HTTP que permiten enviar respuestas en formato JSON.

### Clase 11 – API REST de productos

Desarrollo de una API REST para administrar un catálogo de productos mediante las operaciones CRUD: crear, consultar, actualizar y eliminar.

Incluye:

- Métodos HTTP GET, POST, PUT y DELETE.
- Validación de precios.
- Categorías de productos.
- Búsqueda por nombre.
- Interfaz web mediante HTML, CSS y JavaScript.
- Comunicación con la API mediante fetch.

## Requisitos de ejecución

- Node.js
- npm
- Git
- Visual Studio Code

## Instalación y ejecución

Clonar el repositorio:

```bash
git clone https://github.com/mariosabando/dbp-si-2026-sabando-basurto.git
```

Ingresar a la carpeta de la práctica correspondiente.

Instalar las dependencias:

```bash
npm install
```

Iniciar el servidor:

```bash
node server.js
```

En Windows, si PowerShell bloquea npm, utilizar `npm.cmd install`.

Para visualizar la práctica 11, acceder desde el navegador a:

http://localhost:3000

## Trabajo colaborativo

Se utiliza Git para registrar los cambios de cada integrante y GitHub para compartir los proyectos.

El flujo de trabajo consiste en sincronizar los cambios con git pull, preparar los archivos con git add, registrar las modificaciones con git commit y publicarlas con git push.

La carpeta node_modules se excluye mediante el archivo .gitignore.