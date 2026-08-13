import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { RealtimeGateway } from './common/gateways/realtime.gateway';

/**
 * Módulo raíz que registra infraestructura transversal del backend.
 *
 * @returns Metadatos del módulo de NestJS que conectan Prisma y Socket.IO.
 */
@Module({
  imports: [PrismaModule],
  providers: [RealtimeGateway],
})
export class AppModule {}
