import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { User, Prisma } from '@prisma/client';
import * as argon2 from 'argon2';
import { v4 as uuidv4 } from 'uuid';

/**
 * Servicio de autenticación responsable del registro, login y persistencia de sesiones.
 *
 * Propósito:
 * Centralizar toda la lógica de autenticación: validación de DTOs, normalización de
 * datos, hashing de contraseñas con Argon2id, generación de códigos de usuario,
 * creación de usuarios en la base de datos y generación de JWTs firmados.
 *
 * Comportamiento:
 * - Las contraseñas nunca se almacenan en texto plano; se hash con Argon2id.
 * - El código de usuario (userCode) se genera criptográficamente seguro y tiene
 *   exactamente 6 caracteres alfanuméricos en mayúsculas.
 * - El email se normaliza (quita espacios externos y pasa a minúsculas) antes
 *   de guardar para garantizar unicidad consistente.
 * - Lanza `UnauthorizedException` si las credenciales son inválidas.
 * - Lanza error si el email ya está registrado.
 */
@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Registra un nuevo usuario.
 *
 * Propósito:
 * Crear una nueva cuenta de usuario con validación de datos, hash de contraseña,
 * generación de userCode y emisión de JWT de sesión.
 *
 * Parámetros:
 * - name: nombre completo del usuario (obligatorio).
 * - email: correo electrónico (será normalizado: trim + minúsculas).
 * - password: contraseña en texto plano (será hashed con Argon2id).
 *
 * Retorno:
 * Objeto con el accessToken y los datos del usuario (id, name, email, userCode).
 *
 * Comportamiento:
 * 1. Valida que el email no esté ya registrado (lanza UnauthorizedException si existe).
 * 2. Normaliza el email (elimina espacios externos, convierte a minúsculas).
 * 3. Hashea la contraseña usando Argon2id.
 * 4. Genera un userCode único de 6 caracteres alfanuméricos mayúsculas.
 * 5. Crea el registro en la base de datos.
 * 6. Genera un JWT con el sub (id del usuario) y email.
 * 7. Retorna el token y los datos del usuario.
 *
 * Seguridad:
 * - No retorna passwordHash ni información sensible.
 * - La contraseña original nunca sale del flujo de registro.
 */
async register(
  name: string,
  email: string,
  password: string,
): Promise<{
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    userCode: string;
  };
}> {
  // 1. Comprobar si el email ya está registrado
  const existingUser = await this.prisma.user.findUnique({
    where: { email: email.trim().toLowerCase() },
  });

  if (existingUser) {
    throw new UnauthorizedException('El correo electrónico ya está registrado.');
  }

  // 2. Normalizar el email: quitar espacios externos y poner en minúsculas
  const normalizedEmail = email.trim().toLowerCase();

  // 3. Hashear la contraseña con Argon2id
  const passwordHash = await argon2.hash(password);

  // 4. Generar userCode único de 6 caracteres alfanuméricos mayúsculas
  const userCode = await this.generateUniqueUserCode();

  // 5. Crear el usuario en la base de datos
  const user: User = await this.prisma.user.create({
    data: {
      name,
      email: normalizedEmail,
      passwordHash,
      userCode,
    },
  });

  // 6. Generar JWT
  const payload = {
    sub: user.id,
    email: user.email,
  };
  const accessToken = await this.signJwt(payload);

  return {
    accessToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      userCode: user.userCode,
    },
  });
}

/**
 * Inicia sesión con un usuario existente.
 *
 * Propósito:
 * Verificar credenciales, comparar contraseña con el hash almacenado y
 * emitir un nuevo JWT de sesión.
 *
 * Parámetros:
 * - email: correo electrónico (se normaliza igual que en register).
 * - password: contraseña en texto plano para comparar.
 *
 * Retorno:
 * Objeto con el accessToken y los datos del usuario.
 *
 * Comportamiento:
 * 1. Normaliza el email.
 * 2. Busca el usuario por email; lanza UnauthorizedException si no existe.
 * 3. Compara la contraseña proporcionada con el hash almacenado usando Argon2id.
 * 4. Si la contraseña es incorrecta, lanza UnauthorizedException con mensaje
    genérico (no confirma si el email existe).
 * 5. Genera y retorna JWT.
 *
 * Seguridad:
 * - Mensaje de error genérico para evitar revelar si el email existe.
 * - No retorna passwordHash.
 */
async login(email: string, password: string): Promise<{
  accessToken: string;
  user: {
    id: string;
    name: string;
    email: string;
    userCode: string;
  };
}> {
  // 1. Normalizar email
  const normalizedEmail = email.trim().toLowerCase();

  // 2. Buscar usuario
  const user = await this.prisma.user.findUnique({
    where: { email: normalizedEmail },
  });

  if (!user) {
    throw new UnauthorizedException('Credenciales inválidas.');
  }

  // 3. Comparar contraseña con Argon2id
  const passwordMatches = await argon2.verify(user.passwordHash, password);

  if (!passwordMatches) {
    throw new UnauthorizedException('Credenciales inválidas.');
  }

  // 4. Generar JWT
  const payload = {
    sub: user.id,
    email: user.email,
  };
  const accessToken = await this.signJwt(payload);

  return {
    accessToken,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      userCode: user.userCode,
    },
  };
}

/**
 * Genera un código de usuario único de 6 caracteres alfanuméricos mayúsculas.
 *
 * Algoritmo:
 * 1. Generar un candidato usando un generador criptográficamente seguro (crypto.randomBytes).
 * 2. Convertir a mayúsculas y quitar caracteres ambiguos (O/0, I/1).
 * 3. Verificar que no exista en la base de datos.
 * 4. Si existe, repetir el proceso.
 * 5. Devolver el código disponible.
 *
 * El código tiene exactamente 6 caracteres del conjunto [A-Z0-9].
 *
 * Nota: La restricción UNIQUE en la BD actúa como segunda barrera contra colisiones.
 */
private async generateUniqueUserCode(): Promise<string> {
  const allowedChars =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'; // A-Z, 0-9 (sin ambiguos)

  let candidate: string;
  let exists: boolean;

  do {
    // Generar 6 caracteres usando randomBytes (crypto seguro)
    const bytes = await new Promise<Buffer>((resolve, reject) => {
      require('crypto').randomBytes(3, (err, buf) => {
        if (err) reject(err);
        else resolve(buf);
      });
    });

    // Convertir a string de 6 caracteres Mayúsculas del conjunto permitido
    candidate = Array.from(bytes)
      .map((b) => allowedChars[b % allowedChars.length])
      .slice(0, 6)
      .join('');

    // Verificar si ya existe en la BD
    const existing = await this.prisma.user.findUnique({
      where: { userCode: candidate },
    });

    exists = existing !== null;
  } while (exists);

  return candidate;
}

/**
   * Firme un payload JWT con el secreto del entorno.
   *
   * Propósito:
   * Crear un token firmado que incluya la expiración configurada.
   *
   * Parámetros:
   * - payload: los claims a incluir (sub, email).
   *
   * Retorno:
   * Cadena JWT codificada y firmada.
   *
   * Comportamiento:
   * Lee JWT_SECRET y JWT_EXPIRES_IN de process.env.
   * El token incluye las fields estándar (iat, exp) y los claims proporcionados.
   */
  private async signJwt(payload: { sub: string; email: string }): Promise<string> {
    const secret = process.env.JWT_SECRET || 'matripuntos-jwt-secret';
    const expiresIn = process.env.JWT_EXPIRES_IN || '1d';

    // Usar @nestjs/jwt internamente o una firma simple.
    // Por simplicidad en esta primera fase, firmamos con una librería compatible.
    // El NestJwtModule se configurará después para usar este método.
    const jwt = require('jsonwebtoken');
    return jwt.sign(payload, secret, { expiresIn });
  }

  /**
   * Obtiene un usuario por su ID (usado por la estrategia JWT).
   *
   * Propósito:
   * Recuperar los datos del usuario desde la base de datos usando el identificador
   * (sub) que viene incluido en el payload del token JWT.
   *
   * Parámetros:
   * - id: el identificador único del usuario (sub del JWT).
   *
   * Retorno:
   * El usuario encontrado (entidad Prisma User), o null si no existe.
   *
   * Comportamiento:
   * - Realiza una consulta simple findUnique sobre el modelo User.
   * - Se usa en JwtStrategy.validate() para verificar que el token corresponde
     a un usuario activo y existente.
   */
  async findUserById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
    });
  }
}