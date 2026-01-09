import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TimeLog } from './timelog.entity';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class TimeLogService {
  constructor(
    @InjectRepository(TimeLog)
    private readonly repo: Repository<TimeLog>,
  ) {}

  // 🔹 JSON file load karne ke liye
  private loadDatasets() {
    const filePath = path.join(
      process.cwd(),
      'src',
      'datasets',
      'timelog-datasets.json',
    );

    const file = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(file);
  }

  // 🔹 "10:45" → Date object
  private createDate(time: string): Date {
    const date = new Date();
    const [hour, minute] = time.split(':').map(Number);

    date.setHours(hour, minute, 0, 0);
    return date;
  }

  // 🔹 JSON based dataset insert
  async generateDataset(employeeId: number, type: number) {
    const data = this.loadDatasets();

    const dataset = data.datasets[type];
    if (!dataset) {
      throw new Error('Invalid dataset type');
    }

    const logs: TimeLog[] = dataset.logs.map((log) => {
      return {
        eid: employeeId,
        intime: this.createDate(log.in),
        outtime: this.createDate(log.out),
      } as TimeLog;
    });

    return this.repo.save(logs);
  }

  // 🔹 Attendance calculation ke liye (UNCHANGED)
  async getTotalWorkedHours(eid: number) {
    const logs = await this.repo.find({ where: { eid } });

    return logs.reduce((sum, l) => {
      return sum + (l.outtime.getTime() - l.intime.getTime()) / 36e5;
    }, 0);
  }
}
