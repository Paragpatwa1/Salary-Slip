import { Module } from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { TimeLogModule } from '../timelog/timelog.module';
import { ConfigModule } from '../config/config.module';

@Module({
  imports: [TimeLogModule, ConfigModule],
  providers: [AttendanceService],
  exports: [AttendanceService],
})
export class AttendanceModule {}
