# Reglas de Backend — NestJS + Prisma

## Lectura obligatoria para IA

**La IA DEBE leer este archivo antes de generar o modificar cualquier archivo dentro de `/backend`.**

## 1. Arquitectura modular

Seguir arquitectura modular de NestJS:

- `modules`: agrupación por capacidad de negocio.
- `controllers`: transporte HTTP, validación de entrada y códigos de respuesta.
- `services`: casos de uso y reglas de negocio.
- `dto`: contratos de entrada/salida cuando corresponda.
- `entities`/`types`: modelos de dominio o tipos auxiliares, evitando acoplamiento innecesario con Prisma.
- `common`: filtros, pipes, guards, interceptors, excepciones y utilidades transversales.
- `prisma`: acceso a la infraestructura de persistencia.
- `gateways`: comunicación en tiempo real con Socket.IO.

Evitar controladores con lógica de negocio compleja.

## 2. Endpoints HTTP

- Usar DTOs estrictos para entradas.
- Todo DTO de entrada debe usar `class-validator` y `class-transformer` cuando corresponda.
- Activar `ValidationPipe` global con `whitelist: true`, `forbidNonWhitelisted: true` y `transform: true`.
- No confiar en los tipos de TypeScript como mecanismo de validación en runtime.
- Respetar semántica HTTP y códigos apropiados.
- No retornar entidades internas innecesarias.

## 3. Manejo de excepciones

- Centralizar la normalización de errores mediante filtros/interceptors globales.
- No utilizar `try/catch` de forma indiscriminada para ocultar errores.
- Los errores de dominio deben tener significado funcional.
- Nunca exponer stack traces, secretos o detalles internos en producción.

## 4. Prisma ORM

- Utilizar Prisma como única abstracción de acceso a datos salvo decisión arquitectónica documentada.
- Mantener relaciones explícitas y claves foráneas claras.
- Utilizar índices únicamente donde exista una necesidad de lectura o unicidad justificada.
- Evitar `include`/`select` excesivos; traer solo los campos necesarios.
- Las migraciones son fuente de verdad del esquema desplegado.
- No editar manualmente una migración ya aplicada en entornos compartidos.
- No usar `db push` como sustituto permanente de migraciones.
- No exponer directamente objetos Prisma desde controladores cuando un contrato de API sea más apropiado.
- Utilizar transacciones para operaciones que deban ser atómicas.

## 5. WebSockets / Socket.IO

- Usar `@WebSocketGateway()` y la integración oficial de Socket.IO.
- Separar eventos por dominio/feature.
- Tipar payloads y eventos.
- Validar payloads sensibles antes de procesarlos.
- No emitir información privada a salas incorrectas.
- Documentar nombres de eventos y reglas de rooms.
- Evitar lógica de negocio compleja dentro del gateway; delegarla a servicios.

## 6. Configuración y seguridad

- Configuración mediante variables de entorno.
- Nunca versionar secretos.
- Habilitar CORS con una política explícita según entorno.
- Agregar prefijos de API y versionado cuando el proyecto lo requiera.
- Preparar el backend para logging estructurado, health checks y observabilidad.
