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

La IA NO puede omitir esta regla argumentando que el código es sencillo