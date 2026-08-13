import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

/**
 * Expone PrismaService como proveedor global para los módulos de aplicación.
 *
 * @returns Configuración del módulo de persistencia.
 */
@Global()
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
