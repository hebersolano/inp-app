import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Param,
  Post,
} from '@nestjs/common';
import { PplService } from './ppl.service';
import { GetPplDto } from './ppl-dtos/get-ppl.dto';
import { CreatePplDto } from './ppl-dtos/create-ppl.dto';

@Controller('ppl')
export class PplController {
  constructor(private readonly pplService: PplService) {}

  @Get()
  getUsers() {
    throw new BadRequestException();
  }

  @Get(':id')
  async getPpl(@Param() param: GetPplDto) {
    return this.pplService.findOneBy(param);
  }

  @Post()
  async createPpl(@Body() createPplDto: CreatePplDto) {}
}
