/**
 * Centraliza la configuración de entorno del frontend.
 *
 * Propósito:
 * Concentrar las URLs del backend (HTTP y Socket.IO) en un único punto para
 * que ninguna pantalla o componente incruste endpoints directamente, tal como
 * exige la arquitectura del proyecto.
 *
 * Parámetros:
 * No recibe parámetros; lee las variables EXPO_PUBLIC_* de Expo.
 *
 * Retorno:
 * Constantes exportadas con las URLs base y rutas del backend.
 *
 * Comportamiento:
 * Si no se definen variables de entorno, se usan valores por defecto válidos
 * para desarrollo local (localhost). Expo sustituye las variables
 * EXPO_PUBLIC_* en tiempo de compilación con los valores del archivo .env.
 */

/** URL base del backend para peticiones HTTP. */
export const API_BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';

/** URL completa del namespace Socket.IO en el que publica el gateway. */
export const SOCKET_BASE_URL =
  process.env.EXPO_PUBLIC_SOCKET_URL ?? 'http://localhost:3000/realtime';

/** Ruta del endpoint de salud del backend. */
export const HEALTH_PATH = '/health';