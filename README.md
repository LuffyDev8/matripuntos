# Matripuntos

Monorepo inicial para una aplicación escalable con:

- **Backend:** NestJS + TypeScript + Prisma + PostgreSQL + Socket.IO.
- **Frontend:** Expo + React Native + TypeScript + Zustand.
- **Gobierno para IA:** reglas explícitas en `.rules/`.

## Estructura

```text
matripuntos/
├── backend/
├── frontend/
└── .rules/
```

## Primer arranque

### Backend

```bash
cd backend
npm install
copy .env.example .env
npm run prisma:generate
npm run start:dev
```

### Frontend

```bash
cd frontend
npm install
npx expo start
```

Para web:

```bash
npm run web
```

> Recomendación: para un proyecto Expo nuevo, Expo documenta la plantilla oficial `default@sdk-57`, que usa Expo Router de forma predeterminada. Este esqueleto conserva `App.tsx` porque fue solicitado como base simple; la migración a Expo Router queda preparada para una siguiente fase.

## Primera prueba funcional

El objetivo actual es un primer flujo end-to-end sin base de datos:

```text
Expo → HTTP → NestJS → /health
Expo → Socket.IO → NestJS Gateway
```

### Verificar backend

```bash
cd backend
npm install
copy .env.example .env
npm run prisma:generate
npm run start:dev
```

- `GET http://localhost:3000/health` debe responder:

```json
{ "status": "ok", "service": "matripuntos-backend", "timestamp": "..." }
```

- Socket.IO queda disponible en `http://localhost:3000/realtime` con el evento
  `health:ping` → `health:pong` (los nombres `ping`/`pong` se evitan porque son
  reservados por el protocolo).
- El backend arranca aunque no exista una base de datos: `PrismaService`
  configura el driver adapter de Prisma 7 pero conecta de forma diferida.

### Verificar frontend

```bash
cd frontend
npm install
copy .env.example .env
npm start        # o: npm run web
```

- La pantalla inicial muestra `MATRIPUNTOS`, `Aplicación en construcción` y el
  estado del backend: `Conectando... / Online / Offline` para HTTP y tiempo real.
- Con el backend levantado y la app en `http://localhost:8081` (origen
  permitido por CORS), ambos estados deben pasar a `Online`.

## Reglas para IA

Antes de inciar toda implementacion leer `.rules/AGENTS.md`.
Antes de trabajar en backend, leer `.rules/backend-rules.md`.
Antes de trabajar en frontend, leer `.rules/frontend-rules.md`.
Para cualquier cambio, aplicar `.rules/global-rules.md`.
