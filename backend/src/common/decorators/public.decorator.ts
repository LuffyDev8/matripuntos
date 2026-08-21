/**
 * Decorador para marcar controladores o métodos públicos.
 *
 * Propósito:
 * Permite marcar rutas que no requieren autenticación (por ejemplo, login,
 * registro, health checks). Es una convención para diferenciar endpoints
 * públicos de los protegidos por JwtAuthGuard.
 *
 * Parámetros:
 * No recibe parámetros; es un decorator de clase o método simple.
 *
 * Salida:
 * Adiestra metadatos en la clase Controller o método @Get/@Post, etc.,
 * que pueden ser leídos por guías o interceptores si fuera necesario.
 *
 * Comportamiento:
 * Por sí solo no modifica el comportamiento de la autorización; su propósito
 * es semántico y de documentación, indicando que este endpoint es de acceso
 * público. El guardia JwtAuthGuard ignora los métodos decorados con @Public
 * si se así configurarse, o simplemente sirve como señal para el equipo.
 */
export const Public = () => (target: Function | object, propertyKey?: string | symbol): void => {
  // Decorador vacío; su propósito es metadocumental y convenio.
};

/**
 * Decorador para marcar métodos de controlador como públicos (acceso sin JWT).
 *
 * Propósito:
 * Marcar un método específico dentro de un controlador como accesible sin
 * necesidad de token JWT. Esto es útil para endpoints como register, login,
 * y health checks, manteniendo la infraestructura lista para protección
 * futura en otros endpoints.
 *
 * Parámetros:
 * - target: la clase del controlador.
 * - propertyKey: el nombre del método dentro del controlador.
 *
 * Salida:
 * Ninguno; apenas adiestra el prototipo del método con el metadato Public.
 *
 * Comportamiento:
 * NestJS no procesa este decorador automáticamente; su uso es convencional
 * y puede ser aprovechado por guías personalizadas o para documentación.
 */
export function PublicDecorator(target: Object, propertyKey: string | symbol): void {
  // Decorador de método; vacío, con propósito semántico y documentación.
}