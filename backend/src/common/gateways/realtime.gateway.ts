import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';

/**
 * Gateway inicial de tiempo real para futuras funcionalidades de Matripuntos.
 *
 * @returns Configuración del canal Socket.IO y métodos de eventos registrados.
 */
@WebSocketGateway({
  cors: { origin: '*' },
  namespace: '/realtime',
})
export class RealtimeGateway {
  /**
   * Responde a un evento de salud para verificar que el canal Socket.IO funciona.
   *
   * @param payload Datos opcionales enviados por el cliente.
   * @param client Socket conectado actualmente.
   * @returns Confirmación del evento recibida por el cliente emisor.
   */
  @SubscribeMessage('ping')
  handlePing(
    @MessageBody() payload: unknown,
    @ConnectedSocket() client: Socket,
  ): { event: string; socketId: string; payload: unknown } {
    return {
      event: 'pong',
      socketId: client.id,
      payload,
    };
  }
}
