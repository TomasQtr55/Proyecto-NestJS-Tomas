import { Module } from "@nestjs/common";
import { BlockIpService } from "./services/block-ip.service";
import { BlockIpGuard } from "./guards/block-ip.guard";

@Module({
    providers: [BlockIpGuard, BlockIpService],
    exports: [ BlockIpGuard, BlockIpService]
})

export class CommonModule {}