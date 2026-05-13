import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { UsersController } from './users.controller';

import { envs } from '../config/env';

@Module({
  imports: [
    ClientsModule.register([
      {
        name:'USER_MS',
        transport: Transport.TCP,
        options:{
          host: envs.USER_MS_HOST,
          port: envs.USER_MS_PORT
        }
      }
    ])
  ],
  controllers: [UsersController]
})
export class UsersModule {}
