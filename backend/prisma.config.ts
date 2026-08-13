import 'dotenv/config';
import { defineConfig, env } from 'prisma/config';

/**
 * Configuración central de Prisma para esquema y migraciones.
 *
 * @returns Configuración utilizada por la CLI de Prisma.
 */
export default defineConfig({
  schema: 'prisma/schema.prisma',
  migrations: {
    path: 'prisma/migrations',
  },
  datasource: {
    url: env('DATABASE_URL'),
  },
});
