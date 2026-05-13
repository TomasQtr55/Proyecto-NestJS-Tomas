import { Injectable, OnModuleInit, OnModuleDestroy, Logger } from "@nestjs/common";
import { PrismaClient } from "../generated/prisma/client";


@Injectable()
export class PrismaService extends PrismaClient implements OnModuleDestroy, OnModuleInit {
 private readonly logger = new Logger('prisma Module')
 
 async onModuleInit() {
      await this.$connect();
     this.logger.log('conectado a base de datos')
 };

 async onModuleDestroy() {
     await this.$disconnect()
 };
 

}