import { Inject, Injectable, Logger } from "@nestjs/common";
import { CACHE_MANAGER } from "@nestjs/cache-manager";
import { Cache } from "cache-manager";

@Injectable()
export class BlockIpService {
    private readonly logger = new Logger(BlockIpService.name);

    private readonly MaxAttempts = 3
    private readonly BlockDuration = process.env.NODE_ENV === 'production' ? 3600 : 60;

    constructor(@Inject(CACHE_MANAGER) private readonly cache: Cache) {}

    async RegisterFailed (ip: string, endpoint: string, attemptskey: string, blockKey: string) : Promise<void> {

        const attempts = await this.cache.get<number>(attemptskey) ?? 0 ;

        const newAttempts = attempts + 1

        this.logger.warn(
            `intentos fallidos: ${newAttempts}`
        )

        if ( newAttempts >= this.MaxAttempts ) {
            
            await this.cache.set(blockKey, true, this.BlockDuration * 1000)

            await this.cache.del(attemptskey);

            this.logger.warn(
                `IP bloqueada`                
            )

        } else {
            await this.cache.set(attemptskey, newAttempts, 5 * 60 * 1000)
        }


       
    }

    async resetAttempts(attemptskey: string): Promise<void> {
        await this.cache.del(attemptskey);

    }
}