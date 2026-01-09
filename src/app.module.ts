import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { EmployeeModule } from './employee/employee.module';
import { TimeLogModule } from './timelog/timelog.module';
import { SalaryModule } from './salary/salary.module';
import { ConfigModule } from './config/config.module';
import { AttendanceModule } from './attendance/attendance.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '12345',
      database: 'salary_db',
      autoLoadEntities: true,
      synchronize: true, // ❌ production me false
    }),

    EmployeeModule,
    TimeLogModule,
    ConfigModule,       // ✅ ADD
    AttendanceModule,   // ✅ ADD
    SalaryModule,
  ],
})
export class AppModule {}
