/**
 * Interfaz que define el payload de un token JWT.
 *
 * Propósito:
 * Especificar la estructura esperada de los claims (afirmaciones) incluidos
 * en un token JWT firmado. Esto tipa el objeto que se decodifica del token
 * y que es utilizado por la estrategia JwtStrategy para validar al usuario.
 *
 * Entradas:
 * - sub: identificador único del usuario (geralmente su ID).
 * - email: dirección de correo electrónico del usuario.
 *
 * Salida:
 * Un objeto con la estructura { sub: string; email: string } que coincide
 * con lo que se incluye al firmar el token en signJwt().
 *
 * Comportamiento:
 * La estrategia JWT (JwtStrategy) espera que el payload coincida con esta
 * interfaz. Si el token incluye claims adicionales, son ignorados para
 * efectos de validación en la función validate().
 */
export interface IJwtPayload {
  sub: string;
  email: string;
}