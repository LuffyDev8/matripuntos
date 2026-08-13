import {
  ConnectedSocket,
  MessageBody,
  SubscribeMessage,
  WebSocketGateway,
} from '@nestjs/websockets';
import { Socket } from 'socket.io';

/**
 * Resuelve los orígenes permitidos para el canal Socket.IO.
 *
 * Propósito:
 * Centralizar la política CORS del gateway reutilizando la misma variable de
 * entorno CORS_ORIGINS que se usa para HTTP, de modo que el comportamiento
 * sea consistente en cada entorno.
 *
 * Parámetros:
 * No recibe parámetros; lee CORS_ORIGINS de process.env.
 *
 * Retorno:
 * Un arreglo de orígenes permitidos o "*" si no se han configurado orígenes.
 *
 * Comportamiento:
 * Divide los orígenes por coma y descarta valores vacíos. En ausencia de
 * configuración devuelve "*" para no bloquear el desarrollo local.
 */
function resolveSocketOrigins(): string[] | '*' {
  const value = process.env.CORS_ORIGINS;
  if (!value) {
    return '*';
  }
  return value
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);
}

/**
 * Gateway inicial de tiempo real para futuras funcionalidades de Matripuntos.
 *
 * Propósito:
 * Publicar un canal Socket.IO en el namespace "/realtime" que permita validar
 * la conectividad en tiempo real entre el frontend y el backend.
 *
 * Parámetros:
 * No recibe parámetros; la configuración de CORS proviene del entorno.
 *
 * Retorno:
 * Registra los eventos de entrada ("ping") que el cliente puede utilizar.
 *
 * Comportamiento:
 * Expone el evento "health:ping" que responde con "health:pong", probando el
 * round-trip. La política CORS del canal se resuelve a partir de CORS_ORIGINS.
 *
 * Nota: se evitan los nombres "ping"/"pong" porque están reservados por el
 * protocolo Socket.IO para el latido de la conexión y colisionarían con los
 * eventos personalizados.
 *
 * Eventos:
 * - Cliente → servidor: "health:ping" con payload opcional.
 * - Servidor → cliente: "health:pong" con event, socketId y payload.
 */
@WebSocketGateway({
  cors: { origin: resolveSocketOrigins() },
  namespace: '/realtime',
})
export class RealtimeGateway {
  /**
   * Responde a un evento de salud para verificar que el canal Socket.IO funciona.
   *
   * Propósito:
   * Confirmar al cliente emisor que el gateway está operativo y devolverle un
   * identificador único de su socket.
   *
   * Parámetros:
   * - payload: Datos opcionales enviados por el cliente en el evento
   *   "health:ping".
   * - client: Socket conectado actualmente emisor del evento.
   *
   * Retorno:
   * Objeto con el evento de respuesta "health:pong" y, dentro de la propiedad
   * "data", el id del socket y el payload original. NestJS emite
   * socket.emit(event, data), por lo que "data" es obligatoria para que el
   * cliente reciba información útil.
   *
   * Comportamiento:
   * No ejecuta lógica de negocio; es un mecanismo mínimo y comprobable para
   * validar conectividad en tiempo real.
   */
  @SubscribeMessage('health:ping')
  handlePing(
    @MessageBody() payload: unknown,
    @ConnectedSocket() client: Socket,
  ): { event: string; data: { socketId: string; payload: unknown } } {
    return {
      event: 'health:pong',
      data: {
        socketId: client.id,
        payload,
      },
    };
  }
}