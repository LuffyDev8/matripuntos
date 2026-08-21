import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthDto } from './dtos/auth.dto';
import { Public } from '../common/decorators/public.decorator';

/**
 * Controlador de autenticación.
 *
 * Propósito:
 * Exponer los endpoints de registro e inicio de sesión, y gestionar la respuesta
 * HTTP consistente con accessToken y datos de usuario.
 *
 * Rutas:
 * - POST /auth/register: Registra un nuevo usuario.
 * - POST /auth/login: Inicia sesión con credenciales existentes.
 *
 * Todos los endpoints utilizan el ValidationPipe global (whitelist, forbidNonWhitelisted, transform)
 * para validar los DTOs entrantes.
 */
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * Registro de nuevo usuario.
   *
   * Propósito:
   * Crear una cuenta de usuario validando los datos, hasheando la contraseña,
   * generando el userCode y retornando el JWT de sesión.
   *
   * Body (RegisterDto):
   * - name: nombre completo del usuario.
   * - email: correo electrónico (se normaliza antes de guardar).
   * - password: contraseña en texto plano.
   *
   * Respuesta (201):
   * - accessToken: JWT firmado para sesionar en la aplicación.
   * - user: datos del usuario (id, name, email, userCode).
   *
   * Excepciones:
   * - 409 Conflict: si el email ya está registrado.
   * - 400/422: validaciones de DTO (class-validator).
   *
 * @POST
   * @Route('register')
   */
  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() dto: AuthDto.Register): Promise<{
    accessToken: string;
    user: {
      id: string;
      name: string;
      email: string;
      userCode: string;
    };
  }> {
    return this.authService.register(dto.name, dto.email, dto.password);
  }

  /**
   * Inicio de sesión.
   *
   * Propósito:
   * Validar credenciales (email + password), comparar con el hash Argon2id
   * y retornar el JWT de sesión si son correctas.
   *
   * Body (LoginDto):
   * - email: correo electrónico (se normaliza antes de la búsqueda).
   * - password: contraseña en texto plano.
   *
   * Respuesta (200):
   * - accessToken: JWT firmado para sesionar en la aplicación.
   * - user: datos del usuario (id, name, email, userCode).
   *
   * Excepciones:
   * - 401 Unauthorized: si el email o la contraseña son inválidos.
   *   Retorna un mensaje genérico para no revelar si el email existe.
   *
   * @POST
   * @Route('login')
   */
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() dto: AuthDto.Login): Promise<{
    accessToken: string;
    user: {
      id: string;
      name: string;
      email: string;
      userCode: string;
    };
  }> {
    return this.authService.login(dto.email, dto.password);
  }
}