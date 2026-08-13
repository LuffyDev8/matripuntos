import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '../generated/prisma/client';

/**
 * Encapsula el ciclo de vida del cliente Prisma dentro de NestJS.
 *
 * @returns Instancia administrada de PrismaClient disponible mediante inyección de dependencias.
 */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  /**
   * Abre la conexión de Prisma durante el arranque del módulo NestJS.
   *
   * @returns Promesa que se resuelve cuando el cliente queda conectado.
   */
  async onModuleInit(): Promise<void> {
    await this.$connect();
  }

  /**
   * Cierra de forma ordenada la conexión de Prisma al apagar NestJS.
   *
   * @returns Promesa que se resuelve al liberar los recursos de persistencia.
   */
  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}
