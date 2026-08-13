import { Controller, Get } from '@nestjs/common';

/**
 * Contrato de respuesta del endpoint de salud.
 *
 * Propósito:
 * Tipa la respuesta JSON que el frontend consume para determinar si el
 * backend está operativo, sin depender de la base de datos.
 */
interface HealthStatusResponse {
  /** Estado operacional del servicio: siempre "ok" en esta fase. */
  status: 'ok';
  /** Nombre lógico del servicio publicado. */
  service: string;
  /** Marca de tiempo ISO 8601 en la que se generó la respuesta. */
  timestamp: string;
}

/**
 * Expone el endpoint de salud del backend.
 *
 * Propósito:
 * Permite comprobar que el proceso HTTP responde sin necesidad de que exista
 * una base de datos configurada ni conexiones a servicios externos.
 *
 * Parámetros:
 * No recibe parámetros de entrada.
 *
 * Retorno:
 * Respuesta JSON tipada con el estado, el nombre del servicio y la marca
 * de tiempo.
 *
 * Comportamiento:
 * Devolver una respuesta constante, rápida y sin efectos secundarios. El
 * endpoint queda en la ruta raíz /health (excluido del prefijo global "api")
 * para que el frontend lo consulte de forma directa.
 */
@Controller('health')
export class HealthController {
  /**
   * Responde con el estado de salud del servicio.
   *
   * Propósito:
   * Informar de forma inmediata que el proceso backend está escuchando.
   *
   * Parámetros:
   * No recibe parámetros.
   *
   * Retorno:
   * Objeto HealthStatusResponse con el estado operacional.
   *
   * Comportamiento:
   * No consulta la base de datos ni otros recursos; garantiza disponibilidad
   * incluso si la persistencia todavía no está operativa.
   */
  @Get()
  check(): HealthStatusResponse {
    return {
      status: 'ok',
      service: 'matripuntos-backend',
      timestamp: new Date().toISOString(),
    };
  }
}