import { Injectable, CanActivate, ExecutionContext, HttpException, HttpStatus, Logger } from "@nestjs/common";
import { Cache } from "cache-manager";
import { Inject } from "@nestjs/common";
import { CACHE_MANAGER } from "@nestjs/cache-manager";
import { Request } from "express";

@Injectable()
export class BlockIpGuard implements CanActivate {
    private readonly logger = new Logger(BlockIpGuard.name);

    private readonly maxAttemp = 3

    private readonly blockDuration = 
    process.env.NODE_ENV =='production' ? 3600 : 60
    
    constructor(@Inject(CACHE_MANAGER) private readonly cache : Cache){}

    async cannActive(context:ExecutionContext): Promise<boolean> {
        const request = context.switchToHttp().getRequest<Request>()

        const ip= (request.headers['x-forwarded-for'] as string )?.split(',')[0] || 
        request.socket.remoteAddress || 'unknown';

        const endPoint = request.path
        const blockKey = `blocked:${ip}`
        const attemptsKey = `attemp:${ip}:${endPoint}`

        const isBlocked = await this.cache.get<boolean>(blockKey)

        if (isBlocked){

            const ttl = await this.cache.stores.ttl?.(blockKey) ?? this.blockDuration;
            
            this.logger.warn(
                `la ip: ${ip} a sido bloqueada `
            )

            throw new  HttpException(
                {
                    message: 'IP bloqueada por demasiado intentos',
                    reatryAfterSeconds: ttl,
                },
                HttpStatus.TOO_MANY_REQUESTS
            )
        }

        (request as any).ipData = {ip, endPoint, attemptsKey, blockKey };

        return true
    }
}