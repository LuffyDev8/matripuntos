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

> Recomendación: para un proyecto Expo nuevo, Expo documenta la plantilla oficial `default@sdk-57`, que usa Expo Router de forma predeterminada. Este esqueleto conserva `App.tsx` porque fue solicitado como base simple; la migración a Expo Router queda preparada para una siguiente fase. citeturn933940search1turn933940search2

## Reglas para IA

Antes de trabajar en backend, leer `.rules/backend-rules.md`.
Antes de trabajar en frontend, leer `.rules/frontend-rules.md`.
Para cualquier cambio, aplicar `.rules/global-rules.md`.
