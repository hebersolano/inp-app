import { Module } from '@nestjs/common';
import { PplController } from './ppl.controller';
import { PplService } from './ppl.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PPL } from './ppl-entities/ppl.entity';
import { Perfil } from './ppl-entities/perfil.entity';

@Module({
  controllers: [PplController],
  providers: [PplService],
  imports: [TypeOrmModule.forFeature([PPL, Perfil])],
})
export class PplModule {}
