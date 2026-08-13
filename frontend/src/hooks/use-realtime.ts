import { useEffect, useMemo, useState } from 'react';
import { io, type Socket } from 'socket.io-client';
import { SOCKET_BASE_URL } from '../config/env';

/**
 * Contrato de eventos emitidos por el cliente hacia el servidor.
 *
 * - health:ping: evento de verificación de conectividad con payload de control.
 */
interface RealtimeClientToServerEvents {
  'health:ping': (payload: { client: string; sentAt: string }) => void;
}

/**
 * Contrato de payload que el servidor devuelve en el evento health:pong.
 */
interface RealtimePongPayload {
  /** Identificador único del socket conectado en el servidor. */
  socketId: string;
  /** Datos originales enviados por el cliente en el ping. */
  payload: unknown;
}

/**
 * Contrato de eventos que el servidor envía hacia el cliente.
 *
 * - health:pong: confirmación del round-trip de tiempo real.
 */
interface RealtimeServerToClientEvents {
  'health:pong': (payload: RealtimePongPayload) => void;
}

/**
 * Estado expuesto por useRealtime.
 */
interface RealtimeState {
  /** Indica si el canal Socket.IO está conectado al backend. */
  isConnected: boolean;
  /** Indica si se completó con éxito el round-trip health:ping → health:pong. */
  isRoundTripOk: boolean;
  /** Última respuesta pong recibida, si existe. */
  lastPong: RealtimePongPayload | null;
}

/**
 * Administra una conexión Socket.IO al namespace de tiempo real del backend.
 *
 * Propósito:
 * Establecer y mantener la conexión en tiempo real, y demostrar de forma
 * comprobable el intercambio de eventos mediante un round-trip de ping/pong.
 *
 * Parámetros:
 * No recibe parámetros; la URL proviene de la configuración centralizada.
 *
 * Retorno:
 * Estado con la conectividad del canal y el resultado del último round-trip.
 *
 * Comportamiento:
 * Conecta el socket al montar el hook. Al conectar emite health:ping y espera
 * health:pong; al recibirlo marca el round-trip como correcto. Al desconectar
 * o desmontar limpia los listeners y cierra la conexión. Los eventos se
 * tipan mediante los contratos para evitar cualquier uso de any.
 */
export function useRealtime(): RealtimeState {
  const [isConnected, setIsConnected] = useState(false);
  const [isRoundTripOk, setIsRoundTripOk] = useState(false);
  const [lastPong, setLastPong] = useState<RealtimePongPayload | null>(null);

  const socket: Socket<RealtimeServerToClientEvents, RealtimeClientToServerEvents> =
    useMemo(
      () => io(SOCKET_BASE_URL, { autoConnect: false }),
      [],
    );

  useEffect(() => {
    const handleConnect = (): void => {
      setIsConnected(true);
      setIsRoundTripOk(false);
      socket.emit('health:ping', {
        client: 'matripuntos-frontend',
        sentAt: new Date().toISOString(),
      });
    };

    const handleDisconnect = (): void => {
      setIsConnected(false);
      setIsRoundTripOk(false);
    };

    const handlePong = (payload: RealtimePongPayload): void => {
      setLastPong(payload);
      setIsRoundTripOk(true);
    };

    socket.connect();
    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);
    socket.on('health:pong', handlePong);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.off('health:pong', handlePong);
      socket.disconnect();
    };
  }, [socket]);

  return { isConnected, isRoundTripOk, lastPong };
}