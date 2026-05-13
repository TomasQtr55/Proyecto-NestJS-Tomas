import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import { envs } from './config/env';


async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.TCP,
      options: {
        host: envs.HOST,
        port: envs.TCP_PORT
      }
    }
  )

  const logger = new Logger('User microservices');

  logger.log('connected on port' + envs.TCP_PORT);
  await app.listen()
}
bootstrap();
