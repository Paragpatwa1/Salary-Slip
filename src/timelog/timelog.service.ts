import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TimeLog } from './timelog.entity';
import * as fs from 'fs';
import * as path from 'path';

interface TimeRange {
  in: string;
  out: string;
}

interface Dataset {
  type: string;
  description: string;
  logs: TimeRange[];
}

interface Rules {
  workingDaysInMonth: number;
}

interface DatasetFile {
  rules: Rules;
  datasets: Record<number, Dataset>;
}

@Injectable()
export class TimeLogService {
  constructor(
    @InjectRepository(TimeLog)
    private readonly repo: Repository<TimeLog>,
  ) {}

  private loadDatasets(): DatasetFile {
    const filePath = path.join(
      process.cwd(),
      'src',
      'datasets',
      'timelog-datasets.json',
    );
    const file = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(file) as DatasetFile;
  }

  private createDateForDay(baseDate: Date, time: string): Date {
    const [hour, minute] = time.split(':').map(Number);
    const date = new Date(baseDate);
    date.setHours(hour, minute, 0, 0);
    return date;
  }

  async generateDataset(employeeId: number, type: number) {
    const data = this.loadDatasets();
    const dataset = data.datasets[type];

    if (!dataset) {
      throw new Error('Invalid dataset type');
    }

    const workingDays = data.rules.workingDaysInMonth || 30;
    const allLogs: TimeLog[] = [];

    const startDate = new Date();
    startDate.setHours(0, 0, 0, 0);

    for (let day = 0; day < workingDays; day++) {
      const currentDate = new Date(startDate);
      currentDate.setDate(startDate.getDate() + day);

      for (const log of dataset.logs) {
        allLogs.push({
          eid: employeeId,
          intime: this.createDateForDay(currentDate, log.in),
          outtime: this.createDateForDay(currentDate, log.out),
        } as TimeLog);
      }
    }

    return this.repo.save(allLogs);
  }

  // 🔥 NEW
  async clearEmployeeLogs(employeeId: number) {
    await this.repo.delete({ eid: employeeId });
  }

  async getTotalWorkedHours(eid: number) {
    const logs = await this.repo.find({ where: { eid } });

    return logs.reduce((sum, l) => {
      return sum + (l.outtime.getTime() - l.intime.getTime()) / 36e5;
    }, 0);
  }
}
