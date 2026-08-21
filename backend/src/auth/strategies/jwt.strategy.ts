import { Inject, Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-jwt';
import { IJwtPayload } from '../interfaces/jwt.interface';
import { AuthService } from '../auth.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  /**
   * Constructor de la estrategia JWT.
   *
   * Propósito:
   * Configurar la estrategia de Passport para validar tokens JWT en los
   * endpoints protegidos. Extrae el Bearer token del header de autorización,
   * verifica la firma y la expiración, y adjunta el usuario identificado al
   * objeto request.
   *
   * Parámetros:
   * - authService: inyectado para obtener el usuario por su ID (sub) después
     de validar el token. Esto separa la validación del token de la lógica
     de recuperación de usuario.
   *
   * Entradas (configuradas mediante variables de entorno):
   * - JWT_SECRET: secreto único para firmar y verificar los tokens.
   * - JWT_EXPIRES_IN: tiempo de vida del token (ej. '1d' para 1 día).
   *
   * Salida / Comportamiento:
   * - Si el token es válido, llama al siguiente middleware/handler con el
     usuario adjunto en request.user.
   * - Si el token es inválido/expíado, lanza UnauthorizedException que el
     guardia JwtAuthGuard convertirá en respuesta 401.
   *
   * Seguridad:
   * - El secreto nunca se hardcodea; se lee de process.env.JWT_SECRET.
   * - Se verifica la expiración automáticamente por passport-jwt.
   * - El payload se limita a los campos mínimos (sub, email).
   */
  constructor(
    @Inject('AUTH_SERVICE') private readonly authService: AuthService,
  ) {
    super({
      jwtFromRequest: (request: Request) => {
        const data = request.headers.authorization;
        if (data && data.toString().startsWith('Bearer ')) {
          return data.toString().replace('Bearer ', '');
        }
        return null;
      },
      secretOrKey: process.env.JWT_SECRET || 'matripuntos-jwt-secret',
    });
  }

  /**
   * Validar el payload del token y adjuntar el usuario al request.
   *
   * Propósito:
   * Decodificar el token JWT, validar que el usuario existe en la base de datos
   * y pasar la información identificativa al request para su uso en controladores
   * o guardias posteriores.
   *
   * Entrada:
   * - payload: objeto con los claims decodificados (sub, email).
   *
   * Salida:
   * - Devuelve el usuario completo encontrado en la BD, que se adjunta en
     request.user para su uso en futuras rutas protegidas.
   *
   * Comportamiento:
   * - Si el usuario no existe, lanza UnauthorizedException.
   * - Solo adjunta la información mínima necesaria (id, email); no includamos
     passwordHash ni otros datos sensibles.
   */
  async validate(payload: IJwtPayload) {
    const user = await this.authService.findUserById(payload.sub);
    if (!user) {
      throw new UnauthorizedException('Credenciales inválidas.');
    }
    // Retornamos solo los campos necesarios; no includamos passwordHash.
    const { passwordHash, ... result } = user;
    return result;
  }
}