import { Module } from '@nestjs/common';
import { HealthController } from './health.controller';

/**
 * Agrupa la capacidad de salud y disponibilidad del backend.
 *
 * Propósito:
 * Registrar el controlador de /health como módulo independiente para que el
 * ciclo de vida y las dependencias del endpoint sean explícitos.
 *
 * Parámetros:
 * No recibe parámetros.
 *
 * Retorno:
 * Metadatos del módulo de NestJS con los controladores de salud.
 *
 * Comportamiento:
 * Declara únicamente el controlador; no requiere proveedores adicionales.
 */
@Module({
  controllers: [HealthController],
})
export class HealthModule {}