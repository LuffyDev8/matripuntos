# Reglas globales de Matripuntos

## 1. Regla suprema de comentarios

Todo método, función, clase, variable compleja, DTO o componente de interfaz DEBE incluir comentarios exhaustivos en español utilizando JSDoc/TSDoc.

Cada bloque de documentación debe explicar como mínimo:

1. **Propósito:** qué problema resuelve y qué hace.
2. **Parámetros/Props:** qué recibe, tipos y restricciones relevantes.
3. **Retorno/resultado:** qué devuelve o qué efecto produce.

Para propiedades complejas o decisiones no obvias, explicar también el motivo arquitectónico. Evitar comentarios redundantes sobre operaciones evidentes.

## 2. Convenciones de nombres

- Variables y funciones: `camelCase`.
- Clases, interfaces de implementación, DTOs y componentes: `PascalCase`.
- Archivos y carpetas: `kebab-case`.
- Constantes verdaderamente globales/inmutables: `UPPER_SNAKE_CASE` cuando aporte claridad.
- Tipos e interfaces: `PascalCase`.
- Booleanos: usar prefijos semánticos como `is`, `has`, `can`, `should`.

## 3. Idioma

- Código TypeScript, nombres de variables, APIs y mensajes técnicos orientados al código: **inglés**.
- Comentarios, JSDoc/TSDoc y documentación del repositorio: **español**.

## 4. Calidad

- TypeScript en modo estricto.
- Prohibido introducir `any` salvo una justificación técnica documentada.
- Preferir funciones pequeñas, cohesivas y testeables.
- Evitar duplicación de lógica.
- Mantener separación entre dominio, infraestructura, transporte e interfaz.
- No agregar dependencias sin justificar su necesidad.
- Variables de entorno mediante archivos `.env` no versionados y `.env.example` versionado.
- No almacenar secretos, credenciales, tokens o cadenas de conexión reales en el repositorio.

## 5. Contratos y cambios

- Los contratos HTTP/WebSocket deben estar tipados.
- Cambios de API requieren actualizar DTOs, tipos del cliente y documentación afectada.
- Las migraciones de base de datos deben ser explícitas, revisables y reversibles cuando sea viable.
- Antes de modificar código existente, preservar comportamiento funcional salvo que el cambio esté documentado.
