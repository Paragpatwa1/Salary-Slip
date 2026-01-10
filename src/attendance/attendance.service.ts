import { Injectable } from '@nestjs/common';
import { TimeLogService } from '../timelog/timelog.service';
import { ConfigService } from '../config/config.service';

@Injectable()
export class AttendanceService {
  constructor(
    private readonly timeLogService: TimeLogService,
    private readonly configService: ConfigService,
  ) {}

  async calculateMonthlyAttendance(employeeId: number) {
    const totalHours =
      await this.timeLogService.getTotalWorkedHours(employeeId);

    const fullDayHrs = await this.configService.getNumber('full_day_hours');
    const halfDayHrs = await this.configService.getNumber('half_day_hours');

    let daysWorked = 0;

    if (totalHours >= fullDayHrs) {
      daysWorked = 1;
    } else if (totalHours >= halfDayHrs) {
      daysWorked = 0.5;
    }

    const totalWorkingDays =
      await this.configService.getNumber('total_working_days');

    const leaveTaken = totalWorkingDays - daysWorked;

    return {
      daysWorked,
      leaveTaken,
    };
  }
}
