import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

/**
 * Guardia de autenticación JWT.
 *
 * Propósito:
 * Proporciona una capa de protección para futuros endpoints que requieran
 * autorización. Cuando se aplica `@UseGuards(JwtAuthGuard)` a un controlador
 * o ruta, NestJS verificará automáticamente que el request incluya un token
 * JWT válido en el header `Authorization: Bearer <token>`.
 *
 * Comportamiento:
 * - Si el token es válido y el usuario está identificado, la ejecución
   continúa normalmente al controlador handler.
 * - Si el token es inválido, Ausente o expirado, el guardia lanza una
   excepción que NestJS convierte automáticamente en respuesta HTTP 401
   (Unauthorized) con el mensaje de error correspondiente.
 *
 * Nota:
 * En este paso inicial el guardia está preparado pero aún no se aplica sobre
 * ningún endpoint (quedando como infraestructura lista para usar). En futuras
 * fases se agregará `@UseGuards(JwtAuthGuard)` a los controladores de rutas
 * sensibles.
 */
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}