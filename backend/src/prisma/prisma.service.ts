import { Injectable, OnModuleDestroy } from '@nestjs/common';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

/**
 * Cadena de conexión usada cuando no se define DATABASE_URL en el entorno.
 *
 * Para esta primera fase funcional se recurre al mismo valor documentado en
 * .env.example, de modo que el arranque no dependa de configuración externa.
 */
const DEFAULT_DATABASE_URL =
  'postgresql://postgres:postgres@localhost:5432/matripuntos?schema=public';

/**
 * Encapsula el ciclo de vida del cliente Prisma dentro de NestJS.
 *
 * Propósito:
 * Provee una única instancia administrada de PrismaClient mediante inyección
 * de dependencias, configurada con el driver adapter oficial de PostgreSQL
 * que exige el cliente generado por Prisma 7.
 *
 * Parámetros:
 * No recibe parámetros; lee DATABASE_URL de process.env.
 *
 * Retorno:
 * Instancia de PrismaClient lista para inyección en los módulos del backend.
 *
 * Comportamiento:
 * La conexión es diferida (lazy): no se fuerza un $connect() en el arranque,
 * por lo que el servidor puede levantarse y exponer /health aunque la base de
 * datos no esté disponible. Las consultas reales abren la conexión bajo
 * demanda. Al apagar, $disconnect cierra los recursos de persistencia.
 */
@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy {
  constructor() {
    super({
      adapter: new PrismaPg({
        connectionString: process.env.DATABASE_URL ?? DEFAULT_DATABASE_URL,
      }),
    });
  }

  /**
   * Cierra de forma ordenada la conexión de Prisma al apagar NestJS.
   *
   * Propósito:
   * Liberar el pool de conexiones de PostgreSQL antes de terminar el proceso.
   *
   * Parámetros:
   * No recibe parámetros.
   *
   * Retorno:
   * Promesa que se resuelve al liberar los recursos de persistencia.
   *
   * Comportamiento:
   * Invoca $disconnect de Prisma; si no existe conexión activa, no hace nada.
   */
  async onModuleDestroy(): Promise<void> {
    await this.$disconnect();
  }
}