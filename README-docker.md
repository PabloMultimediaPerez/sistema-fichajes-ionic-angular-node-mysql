# Ejecucion con Docker

Este proyecto ya no necesita XAMPP para ejecutarse en local.

## Servicios

- `db`: MySQL 8 con la base de datos `api_dism`
- `backend`: API Node.js en `http://localhost:8080`
- `app-usuarios`: Ionic en `http://localhost:8100`
- `app-admin`: Ionic en `http://localhost:8101`

## Arranque

```powershell
docker compose up --build
```

Para dejarlo en segundo plano:

```powershell
docker compose up --build -d
```

## Parada

```powershell
docker compose down
```

Si quieres borrar tambien el volumen de MySQL:

```powershell
docker compose down -v
```

## Notas

- La base de datos se inicializa desde `docker/mysql/init/01-schema.sql`.
- El backend ya no apunta a MySQL en `localhost`, sino al servicio `db` dentro de Docker.
- Las dos apps Ionic siguen consumiendo la API en `http://localhost:8080`, que es correcto cuando las abres desde el navegador del host.
- MySQL arranca con `mysql_native_password` para ser compatible con el driver `mysql` que usa el backend.

## Si cambias la configuracion de MySQL

Si ya habias creado el volumen antes de cambiar la configuracion o los scripts SQL, recrea la base:

```powershell
docker compose down -v
docker compose up --build
```
