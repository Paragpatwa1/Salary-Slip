import { Module } from '@nestjs/common';
import { SalaryService } from './salary.service';
import { SalaryController } from './salary.controller';
import { EmployeeModule } from '../employee/employee.module';
import { AttendanceModule } from '../attendance/attendance.module';
import { TimeLogModule } from '../timelog/timelog.module'; // 🔥 add

@Module({
  imports: [
    EmployeeModule,
    AttendanceModule,
    TimeLogModule, // 🔥 THIS FIXES THE ERROR
  ],
  providers: [SalaryService],
  controllers: [SalaryController],
})
export class SalaryModule {}
