import { useEffect, useMemo, useState } from 'react';
import { io, type Socket } from 'socket.io-client';

interface RealtimeState {
  /** Indica si el cliente Socket.IO está conectado al backend. */
  isConnected: boolean;
}

/**
 * Administra una conexión básica al namespace de tiempo real del backend.
 *
 * @param url URL completa del namespace Socket.IO.
 * @returns Estado de conexión del canal en tiempo real.
 */
export function useRealtime(url: string): RealtimeState {
  const [isConnected, setIsConnected] = useState(false);

  const socket: Socket = useMemo(() => io(url, { autoConnect: false }), [url]);

  useEffect(() => {
    socket.connect();
    const handleConnect = () => setIsConnected(true);
    const handleDisconnect = () => setIsConnected(false);

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
      socket.disconnect();
    };
  }, [socket]);

  return { isConnected };
}
