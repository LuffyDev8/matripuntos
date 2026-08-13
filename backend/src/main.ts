import 'reflect-metadata';
import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { GlobalExceptionFilter } from './common/filters/global-exception.filter';

/**
 * Arranca la aplicación HTTP de Matripuntos.
 *
 * Propósito:
 * Crear la aplicación NestJS, configurar validación, filtro de excepciones,
 * prefijo de rutas y CORS, y ponerla a escuchar en el puerto configurado.
 *
 * Parámetros:
 * No recibe parámetros; lee PORT y CORS_ORIGINS de process.env.
 *
 * Retorno:
 * Promesa que se resuelve cuando NestJS queda escuchando conexiones.
 *
 * Comportamiento:
 * El prefijo global "api" se aplica a las rutas de negocio pero excluye la
 * ruta de salud, que permanece en /health. El CORS se restringe a los
 * orígenes declarados en CORS_ORIGINS para desarrollo local de Expo.
 */
async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);

  /**
   * Pipeline global de validación para garantizar que las entradas HTTP cumplan
   * los DTO y para evitar propiedades no declaradas dentro de los contratos.
   */
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  app.useGlobalFilters(new GlobalExceptionFilter());
  app.setGlobalPrefix('api', { exclude: ['health'] });

  const port = Number(process.env.PORT ?? 3000);
  const corsOrigins = (process.env.CORS_ORIGINS ?? 'http://localhost:8081')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

  app.enableCors({ origin: corsOrigins, credentials: true });
  await app.listen(port);
}

void bootstrap();