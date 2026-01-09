import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Config } from './config.entity';

@Injectable()
export class ConfigService {
  constructor(
    @InjectRepository(Config)
    private readonly repo: Repository<Config>,
  ) {}

  async getNumber(setting: string): Promise<number> {
    const row = await this.repo.findOne({ where: { settings: setting } });
    return row ? Number(row.value) : 0;
  }
}
