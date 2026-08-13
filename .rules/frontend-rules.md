# Reglas de Frontend — Expo + React Native

## Lectura obligatoria para IA

**La IA DEBE leer este archivo antes de generar o modificar cualquier archivo dentro de `/frontend`.**

## 1. Estructura

Usar una estructura orientada a responsabilidades:

- `components/atoms`: componentes visuales primitivos y reutilizables.
- `components/molecules`: composiciones pequeñas de componentes.
- `screens`: pantallas completas y composición de casos de uso.
- `hooks`: hooks reutilizables.
- `store`: estado global con Zustand.
- `services`: integración con HTTP, Socket.IO y otros servicios externos.
- `types`: contratos TypeScript compartidos por el frontend.
- Agregar `features/` posteriormente cuando el dominio crezca lo suficiente para justificar agrupación por feature.

## 2. Estado global

- Usar **Zustand** para estado global.
- Mantener en Zustand únicamente estado realmente compartido.
- El estado local de UI debe permanecer en el componente cuando sea apropiado.
- Evitar stores monolíticos; separar por dominio/feature.
- No usar estado global como sustituto de una estrategia de cache de servidor.

## 3. TypeScript y Props

- TypeScript estricto.
- Props siempre tipadas mediante interfaces o tipos claros.
- Evitar `any`.
- Las respuestas de servicios deben tiparse.
- Los estados derivados deben tener el tipo inferido cuando sea seguro.

## 4. Componentes y estilos

- Preferir componentes funcionales.
- Los componentes deben tener una única responsabilidad principal.
- Separar lógica de acceso a datos de la presentación.
- Evitar estilos inline repetitivos.
- Centralizar tokens visuales cuando el sistema de diseño crezca.
- Mantener componentes pequeños y reutilizables.
- Priorizar accesibilidad y comportamiento consistente en Android, iOS y web.

## 5. Navegación y datos

- Para nuevos proyectos Expo, preferir Expo Router y rutas basadas en archivos.
- Centralizar endpoints de API y configuración de Socket.IO.
- No incrustar URLs de backend dentro de múltiples pantallas.
- Manejar estados de loading, success, empty y error explícitamente.

## 6. Rendimiento

- Evitar renders innecesarios.
- Usar listas virtualizadas para colecciones grandes.
- Memorizar componentes o cálculos únicamente cuando exista una razón observable.
- No ejecutar trabajo costoso durante cada render.
