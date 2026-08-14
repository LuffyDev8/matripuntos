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

# Regla obligatoria de documentación técnica

Esta regla es de cumplimiento obligatorio para cualquier código nuevo o modificado.

## 1. Elementos que DEBEN documentarse

Todo elemento que contenga lógica, responsabilidad o comportamiento propio DEBE incluir documentación TSDoc/JSDoc en español.

Esto incluye:

- clases
- métodos
- funciones
- funciones flecha con lógica
- constructores cuando tengan comportamiento relevante
- DTOs
- interfaces complejas
- types complejos
- servicios
- controladores
- gateways
- hooks
- stores
- componentes React/React Native
- componentes reutilizables
- utilities
- guards
- interceptors
- filters
- providers
- middlewares
- adaptadores
- repositorios
- transformaciones de datos
- algoritmos
- validaciones complejas
- configuraciones complejas

## 2. Información mínima obligatoria

Cada implementación documentada debe explicar:

### Propósito
Qué hace la implementación y cuál es su responsabilidad.

### Entradas
Parámetros, propiedades, props, dependencias o datos recibidos.

### Salida
Qué devuelve, modifica, emite o produce.

### Comportamiento
Explicación de la lógica relevante.

## 3. Formato obligatorio

Utilizar TSDoc/JSDoc:

/**
 * Descripción de la responsabilidad.
 *
 * Propósito:
 * Explicación detallada.
 *
 * Parámetros:
 * Explicación de cada entrada.
 *
 * Retorno:
 * Explicación del resultado.
 *
 * Comportamiento:
 * Explicación de la lógica importante.
 */

## 4. Comentarios prohibidos

No utilizar comentarios vacíos o redundantes:

// constructor
// función
// obtiene usuarios
// retorna usuarios

Los comentarios deben aportar contexto técnico.

## 5. Variables simples

No es obligatorio documentar variables primitivas y autoexplicativas.

Ejemplo permitido:

const port = 3000;

Sin embargo, deben documentarse variables que representen:

- decisiones técnicas
- configuraciones complejas
- estructuras de datos relevantes
- transformaciones
- reglas de negocio
- valores cuyo significado no sea evidente

## 6. Regla de revisión

Antes de considerar terminada cualquier implementación, la IA DEBE revisar el código modificado y detectar elementos con lógica relevante que no tengan documentación.

No se considera terminada una tarea si existen implementaciones relevantes sin documentación.

## 7. Idioma

Código:
English.

Comentarios y documentación:
Español.

## 8. Obligación de la IA

La IA debe leer este archivo antes de crear o modificar cualquier archivo del proyecto.

La IA NO puede omitir esta regla argumentando que el código es sencillo.