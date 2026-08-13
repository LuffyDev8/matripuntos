import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

/**
 * Normaliza excepciones HTTP y excepciones inesperadas en una respuesta consistente.
 *
 * @returns Respuesta JSON con código, estado HTTP y ruta del request.
 */
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  /**
   * Convierte una excepción capturada en una respuesta HTTP segura y predecible.
   *
   * @param exception Excepción producida durante el procesamiento del request.
   * @param host Contexto de ejecución proporcionado por NestJS.
   * @returns No retorna un valor; escribe directamente la respuesta HTTP.
   */
  catch(exception: unknown, host: ArgumentsHost): void {
    const httpContext = host.switchToHttp();
    const response = httpContext.getResponse<Response>();
    const request = httpContext.getRequest<Request>();

    const status = exception instanceof HttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const exceptionResponse = exception instanceof HttpException
      ? exception.getResponse()
      : 'Internal server error';

    response.status(status).json({
      statusCode: status,
      message: exceptionResponse,
      path: request.url,
      timestamp: new Date().toISOString(),
    });
  }
}
