import { Module } from '@nestjs/common';
import { SalaryService } from './salary.service';
import { SalaryController } from './salary.controller';
import { EmployeeModule } from '../employee/employee.module';
import { AttendanceModule } from '../attendance/attendance.module';

@Module({
  imports: [
    EmployeeModule,
    AttendanceModule, // ✅ REQUIRED
  ],
  providers: [SalaryService],
  controllers: [SalaryController],
})
export class SalaryModule {}
