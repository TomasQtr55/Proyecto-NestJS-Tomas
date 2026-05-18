import { Module } from '@nestjs/common';
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';
import { CacheModule } from '@nestjs/cache-manager';
import { APP_GUARD } from '@nestjs/core';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { createClient } from 'redis';
import { redisStore } from 'cache-manager-redis-yet';

@Module({
  imports: [
    // ── Rate limiting global ───────────────────────────────────────────────
    ThrottlerModule.forRoot([
      {
        name: 'global',
        ttl: 60000,
        limit: 5,
      },
    ]),

    // ── Redis como store de caché ──────────────────────────────────────────
    CacheModule.registerAsync({
      isGlobal: true, // disponible en toda la app sin importar en cada módulo
      useFactory: async () => ({
        store: await redisStore({
          socket: {
            host: 'localhost',
            port: 6379,
          },
        }),
      }),
    }),

    UsersModule,
    AuthModule,
  ],
  providers: [
    // ── Aplicamos ThrottlerGuard globalmente ───────────────────────────────
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
  ],
})
export class AppModule {}