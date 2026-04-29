# Sistema de Fichajes con Ionic, Angular, Node.js, MySQL y Docker

Proyecto academico desarrollado originalmente en el contexto de la asignatura DISM (Dispositivos e Infraestructuras para Sistemas Multimedia). La aplicacion implementa un sistema de fichaje con dos interfaces diferenciadas:

- `frontend-usuarios`: aplicacion para iniciar sesion, registrar fichajes y consultar fichajes realizados.
- `frontend-admin`: aplicacion para gestionar usuarios, trabajos y visualizacion administrativa.

La solucion se completa con una API REST en Node.js y una base de datos MySQL, todo orquestado con Docker Compose para facilitar la ejecucion local.

## Tecnologias utilizadas

- Angular
- Ionic
- Capacitor
- TypeScript
- JavaScript
- HTML
- SCSS / CSS
- Node.js
- MySQL
- OpenAPI / Swagger
- Docker y Docker Compose

## Funcionalidades principales

- Autenticacion de usuarios.
- Registro de fichajes de entrada.
- Finalizacion manual y automatica de fichajes.
- Asociacion de fichajes a trabajos concretos.
- Captura de geolocalizacion en el momento del fichaje.
- Consulta de fichajes por usuario.
- Gestion administrativa de usuarios y trabajos.

## Arquitectura del proyecto

El repositorio esta organizado en cuatro bloques principales:

- `frontend-usuarios/`: frontend Ionic + Angular orientado al usuario final.
- `frontend-admin/`: frontend Ionic + Angular orientado a tareas administrativas.
- `backend/`: backend Node.js con rutas documentadas mediante OpenAPI.
- `docker/`: scripts y configuracion de inicializacion de la base de datos MySQL.

## Estructura del repositorio

```text
sistema-fichajes-ionic-angular-node-mysql/
├── backend/
├── docker/
├── frontend-admin/
├── frontend-usuarios/
├── docker-compose.yml
├── README.md
└── README-docker.md
```

## Ejecucion con Docker

Este proyecto puede ejecutarse integramente con Docker, sin necesidad de XAMPP ni instalaciones manuales de MySQL.

### Servicios

- `db`: MySQL 8 con la base de datos `api_dism`
- `backend`: API Node.js disponible en `http://localhost:8080`
- `app-usuarios`: contenedor de `frontend-usuarios` en `http://localhost:8100`
- `app-admin`: contenedor de `frontend-admin` en `http://localhost:8101`

### Arranque

```powershell
docker compose up --build
```

Para ejecutarlo en segundo plano:

```powershell
docker compose up --build -d
```

### Parada

```powershell
docker compose down
```

Si ademas quieres eliminar el volumen de MySQL:

```powershell
docker compose down -v
```

### Notas de ejecucion

- La base de datos se inicializa desde `docker/mysql/init/01-schema.sql`.
- El backend se conecta al servicio `db` dentro de Docker.
- Las aplicaciones frontend consumen la API desde `http://localhost:8080`.
- Si modificas la estructura SQL y ya existe un volumen previo, conviene recrearlo con `docker compose down -v`.

## API y persistencia

La API expone operaciones para:

- autenticacion,
- gestion de usuarios,
- gestion de trabajos,
- creacion y consulta de fichajes,
- finalizacion de fichajes.

La persistencia se basa en MySQL con tablas para `usuarios`, `trabajos`, `fichajes` y `ApiKey`.

## Que demuestra este proyecto

Este repositorio esta pensado como pieza de portfolio tecnico y muestra experiencia practica en:

- desarrollo frontend con Angular e Ionic,
- integracion con capacidades del dispositivo mediante Capacitor,
- diseno de flujos entre frontend y backend,
- modelado de datos en SQL,
- construccion de APIs REST en Node.js,
- uso de Docker para reproducibilidad del entorno,
- resolucion de incidencias reales de validacion, fechas, geolocalizacion y despliegue local.

## Contexto del proyecto

La implementacion funcional principal corresponde al trabajo original realizado durante la asignatura. La version publicada del repositorio puede incluir tareas posteriores de limpieza, documentacion y adaptacion para su presentacion como portfolio.

## Mejoras futuras posibles

- Anadir capturas de pantalla o GIFs en `docs/`.
- Incorporar pruebas automaticas mas completas.
- Mejorar la documentacion del contrato OpenAPI.
- Sustituir dependencias legacy del backend por alternativas mas actuales.

## Estado actual

El proyecto arranca con Docker y reproduce el flujo principal de administracion, login, fichaje y consulta.
