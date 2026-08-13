# Matripuntos Backend

Backend base construido con NestJS, TypeScript, Prisma y Socket.IO.

## Instalación

```bash
npm install
copy .env.example .env
npm run prisma:generate
npm run start:dev
```

En macOS/Linux, sustituye `copy` por `cp`.

## Endpoints base

- HTTP: `GET /api/...` queda preparado para módulos funcionales.
- Socket.IO: namespace `/realtime`.
- Evento de prueba: `ping` → respuesta `pong`.

## Base de datos

Configura `DATABASE_URL` antes de ejecutar las migraciones:

```bash
npx prisma migrate dev --name init
```
