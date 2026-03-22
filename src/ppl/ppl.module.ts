import { Module } from '@nestjs/common';
import { PplController } from './ppl.controller';
import { PplService } from './ppl.service';

@Module({
  controllers: [PplController],
  providers: [PplService],
})
export class PplModule {}
