import {
  BadRequestException,
  Injectable,
  RequestTimeoutException,
} from '@nestjs/common';
import { FindOptionsWhere, Repository } from 'typeorm';
import { PplFindByQuery } from './ppl-types/ppl-find-by-query.type';
import { PPL } from './ppl-entities/ppl.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class PplService {
  constructor(
    @InjectRepository(PPL)
    private pplRepository: Repository<PPL>,
  ) {}

  async findOneBy(where: FindOptionsWhere<PplFindByQuery>): Promise<PPL> {
    let ppl: PPL | null = null;
    try {
      ppl = await this.pplRepository.findOneBy(where);
    } catch {
      throw new RequestTimeoutException(
        'Unable to process request at the moment, try later',
      );
    }
    if (!ppl) throw new BadRequestException('ppl does not exists');
    return ppl;
  }
}
