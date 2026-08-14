import { IsString, IsEmail, MinLength, Matches, IsNotEmpty } from 'class-validator';

/**
 * DTOs de autenticación para los endpoints POST /auth/register y POST /auth/login.
 *
 * Propósito:
 * Definir la estructura de las peticiones entrantes para el registro e inicio
 * de sesión, con validaciones de clase usando class-validator. El ValidationPipe
 * global (whitelist, forbidNonWhitelisted, transform) aplicará estas validaciones
 * en tiempo de ejecución.
 *
 * Nota:
 * - `confirmPassword` se incluye en el DTO de registro pero **no se envía al backend**;
 *   la validación se realiza únicamente en el frontend.
 * - El email se normaliza (trim + lowercase) en el servicio antes de guardar; la
 *   validación aquí asegura que tenga formato de email válido.
 */
export namespace AuthDto {
  /**
   * DTO para el registro de nuevo usuario.
   *
   * Propiedades:
   * - name: nombre obligatorio, string, longitud razonable.
   * - email: email obligatorio, debe ser válido formato email.
   * - password: contraseña obligatoria, mínima 6 caracteres, no vacío.
   * - confirmPassword: confirmación de contraseña (validación en frontend solo;
 *   no se envía al backend).
   */
  export class Register {
    @IsString()
    @IsNotEmpty()
    @MinLength(2)
    name: string;

    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    password: string;

    /**
     * Confirmación de contraseña.
     *
     * Propósito:
     * Permitir al usuario confirmar su contraseña en el frontend.
     * Esta propiedad **no se envía** al endpoint backend /auth/register.
     */
    confirmPassword: string;
  }

  /**
   * DTO para el inicio de sesión.
   *
   * Propiedades:
   * - email: correo electrónico obligatorio y válido.
   * - password: contraseña obligatoria.
   */
  export class Login {
    @IsEmail()
    @IsNotEmpty()
    email: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(6)
    password: string;
  }
}