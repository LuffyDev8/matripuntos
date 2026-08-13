/**
 * Cliente HTTP mínimo para consultar el backend de Matripuntos.
 *
 * Propósito:
 * Centralizar la construcción de peticiones HTTP y el tipado de respuestas,
 * de modo que las pantallas no dependan directamente de fetch ni de URLs.
 *
 * Parámetros:
 * No recibe parámetros.
 *
 * Retorno:
 * Funciones reutilizables para consumir los endpoints del backend.
 *
 * Comportamiento:
 * Todas las peticiones parten de API_BASE_URL y devuelven datos tipados.
 * Los errores HTTP se propagan como excepciones para que el llamador decida
 * cómo presentarlos.
 */
import { API_BASE_URL, HEALTH_PATH } from '../config/env';
import type { ApiHealthResponse } from '../types/api';

/**
 * Consulta el estado de salud del backend.
 *
 * Propósito:
 * Determinar si el backend está operativo realizando una petición GET al
 * endpoint /health.
 *
 * Parámetros:
 * No recibe parámetros.
 *
 * Retorno:
 * Promesa con la respuesta tipada ApiHealthResponse si el servicio responde
 * correctamente.
 *
 * Comportamiento:
 * Lanza una excepción si el backend no responde o devuelve un código de error
 * HTTP; el llamador la interpreta como backend no disponible.
 */
export async function checkBackendHealth(): Promise<ApiHealthResponse> {
  const url = `${API_BASE_URL}${HEALTH_PATH}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Health request failed with status ${response.status}`);
  }

  return (await response.json()) as ApiHealthResponse;
}