import { Module } from '@nestjs/common';
import { RealtimeGateway } from './common/gateways/realtime.gateway';
import { HealthModule } from './health/health.module';
import { PrismaModule } from './prisma/prisma.module';

/**
 * Módulo raíz que registra infraestructura transversal del backend.
 *
 * Propósito:
 * Componer los módulos de capacidad (salud, persistencia) y los proveedores
 * transversales (Socket.IO) que necesita la aplicación.
 *
 * Parámetros:
 * No recibe parámetros.
 *
 * Retorno:
 * Metadatos del módulo de NestJS que conectan Prisma, salud y Socket.IO.
 *
 * Comportamiento:
 * Registra HealthModule para /health y PrismaModule como proveedor global de
 * persistencia. RealtimeGateway queda disponible como canal en tiempo real.
 */
@Module({
  imports: [PrismaModule, HealthModule],
  providers: [RealtimeGateway],
})
export class AppModule {}