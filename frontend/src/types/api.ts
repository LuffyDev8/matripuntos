/**
 * Contrato de ejemplo para una respuesta de estado del backend.
 */
export interface ApiHealthResponse {
  /** Identificador lógico del servicio. */
  service: string;
  /** Estado operacional reportado por el servicio. */
  status: 'ok' | 'degraded' | 'down';
}
