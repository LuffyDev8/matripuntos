import { useEffect, useState } from 'react';
import { checkBackendHealth } from '../services/api-client';

/**
 * Estado posible de conectividad con el backend.
 *
 * - connecting: comprobación inicial o re-intento en curso.
 * - online: el backend respondió correctamente.
 * - offline: el backend no respondió o devolvió un error.
 */
export type BackendHealthStatus = 'connecting' | 'online' | 'offline';

/**
 * Resultado expuesto por useBackendHealth.
 */
interface UseBackendHealthResult {
  /** Estado actual de conectividad con el backend. */
  status: BackendHealthStatus;
  /** Marca de tiempo ISO de la última comprobación realizada. */
  lastCheckedAt: string | null;
  /** Fuerza una nueva comprobación inmediata. */
  refetch: () => void;
}

/**
 * Comprueba periódicamente la salud del backend.
 *
 * Propósito:
 * Mantener la pantalla informada del estado real del backend consultando
 * /health de forma automática con un intervalo configurable.
 *
 * Parámetros:
 * - intervalMs: Frecuencia de comprobación en milisegundos (por defecto 5000).
 *
 * Retorno:
 * Objeto con el estado de conectividad, la última marca de comprobación y una
 * función para forzar una comprobación inmediata.
 *
 * Comportamiento:
 * Ejecuta la petición al montar el hook y después cada intervalo. Si la
 * respuesta es "ok" marca online; cualquier error de red o HTTP marca offline.
 * Al desmontar cancela el temporizador y evita actualizaciones de estado
 * posteriores para no provocar fugas.
 */
export function useBackendHealth(
  intervalMs = 5000,
): UseBackendHealthResult {
  const [status, setStatus] = useState<BackendHealthStatus>('connecting');
  const [lastCheckedAt, setLastCheckedAt] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState(0);

  useEffect(() => {
    let isCancelled = false;

    const runCheck = async (): Promise<void> => {
      try {
        const response = await checkBackendHealth();
        if (isCancelled) {
          return;
        }
        setStatus(response.status === 'ok' ? 'online' : 'offline');
      } catch {
        if (isCancelled) {
          return;
        }
        setStatus('offline');
      }
      if (!isCancelled) {
        setLastCheckedAt(new Date().toISOString());
      }
    };

    void runCheck();
    const timer = setInterval(() => void runCheck(), intervalMs);

    return () => {
      isCancelled = true;
      clearInterval(timer);
    };
  }, [intervalMs, refreshToken]);

  const refetch = (): void => setRefreshToken((token) => token + 1);

  return { status, lastCheckedAt, refetch };
}